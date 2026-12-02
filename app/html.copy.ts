import { codeToHtml } from '@pierre/highlights';
import type { Lang, Theme } from '@pierre/highlights';
import { monoDark, monoLight } from './theme';
import { raw } from './raw';
import dirs from '@/tree.json';
import styles from '@/components/CodeBlock/CodeBlock.module.scss';

export type Options = {
    file: string;
    lang?: Lang | (string & {});
    slug?: string[];
    path?: string;
    isIndex?: boolean;
    themes?: {
        light?: Theme;
        dark?: Theme;
    };
};

type TreeItem = {
    type: string;
    name: string;
    contents?: TreeItem[];
};

const BASE_URL = '/repo/';

function isPascalCase(text: string) {
    return /^[A-Z]/.test(text);
}

// slug: n length array [topLevel, subLevel1, subLevel2, ...];
function walkTree({ slug, file, dirs }: { slug?: string[]; file: string; dirs: TreeItem }) {
    if (!slug) return '';

    const parentDirs = slug.slice(0, -1);

    const files = dirs.contents?.filter(({ type }) => type === 'file');

    console.log(parentDirs, file, dirs.contents, files);

    // for (let i = 0; i < parentDirs.length; i++) {
    //     console.log(i, slug[i]);
    // }
}

function convertToLink({
    link,
    quote,
    label = `${quote}${link}${quote}`,
    prefix,
    slug,
    // path,
    isPath,
    isIndex,
}: {
    link: string;
    quote: string;
    label?: string;
    prefix?: string;
    slug?: string[];
    path?: string;
    isPath?: boolean;
    isIndex?: boolean;
}) {
    if (link.split('/')[0] === 'next') {
        return label;
    }

    if (label === 'styles') {
        return label;
    }

    // console.log(slug, slug?.slice(0, -1));

    // let slug = link.replace('@/', '/').replace('./', path ? `${path}/` : '');
    // let href = link.replace('@/', slug ? slug?.slice(0, -1).join('/') : '').replace('./', '');
    let href = link.replace('@/', BASE_URL).replace('./', '');

    if (link.includes('components')) {
        if (isPath) {
            href = `${href}/index.ts`;
        } else {
            href = `${href}/${label}.tsx`;
        }
    } else if (!isIndex) {
        const parts = href.split('.');
        const hasExt = parts.length > 1 && parts.at(-1);

        if (!hasExt) {
            if (isPath) {
                walkTree({ slug, file: href, dirs });
            }

            href = isPascalCase(label) ? `${href}.tsx` : `${href}.ts`;
        }
    }

    if (isIndex && prefix?.trim() === 'export') {
        href = `${href}.tsx`;
    }

    return `<a class="${styles.import}" href="${href}">${label}</a>`;
}

function separateAndConvertNamesToLinks({
    names,
    link,
    quote,
    prefix,
    slug,
    path,
    isIndex,
}: {
    names: string;
    link: string;
    quote: string;
    prefix?: string;
    slug?: string[];
    path?: string;
    isIndex?: boolean;
}) {
    return names.replace(/\b(?!type\b|as\b)(\w+)/g, (name) =>
        convertToLink({ link, quote, label: name, prefix, path, slug, isIndex }),
    );
}

export function html({ file, lang, slug, path, isIndex, themes }: Options) {
    const text = raw(file);

    const bytes = codeToHtml(text, {
        lang: lang || 'tsx',
        themes: {
            light: themes?.light || monoLight,
            dark: themes?.dark || monoDark,
        },
        defaultColor: 'light-dark()',
    });

    return (
        new TextDecoder()
            .decode(bytes)
            // External links
            .replace(/(https?:\/\/[^\s<"']+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>')
            // Internal routes
            .replace(/(['"])((?:<[^>]+>)*)(\/[a-zA-Z0-9/_-]*)((?:<[^>]+>)*)\1/g, '$1$2<a href="$3">$3</a>$4$1')
            // Markdown Links
            // /(?<!!)\[([^\]]+)\]\(([^)]+)\)/g // ignore images variant
            .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '[$1](<a href="$2">$2</a>)')
            // Named imports/exports & combined direct + named imports
            .replace(
                /(\b(?:import|export)[^\S\r\n]+(?:type[^\S\r\n]+)?)(?:(\w+)([^\S\r\n]*,[^\S\r\n]*))?\{([^}\r\n]+)\}([^\S\r\n]+from[^\S\r\n]+)(['"])([^'"\r\n]+)\6/g,
                (
                    _match,
                    prefix: string,
                    direct: string | undefined,
                    comma: string | undefined,
                    names: string,
                    from: string,
                    quote: string,
                    link: string,
                ) => {
                    const directPart = direct
                        ? `${convertToLink({ link, quote, label: direct, path, slug })}${comma}`
                        : '';

                    return `${prefix}${directPart}{${separateAndConvertNamesToLinks({ names, link, quote, prefix, path, slug, isIndex })}}${from}${convertToLink({ link, quote, path, slug, isPath: true, prefix, isIndex })}`;
                },
            )
            // Direct imports
            .replace(
                /(\bimport[^\S\r\n]+(?:type[^\S\r\n]+)?)(\w+)([^\S\r\n]+from[^\S\r\n]+)(['"])([^'"\r\n]+)\4/g,
                (_match, prefix: string, direct: string, from: string, quote: string, link: string) => {
                    return `${prefix}${convertToLink({ link: link, quote: quote, label: direct, path, slug })}${from}${convertToLink({ link: link, quote: quote, path, slug })}`;
                },
            )
            // Unnamed imports
            .replace(/(\bimport[^\S\r\n]+)(['"])([^'"\r\n]+)\2/g, (_match, p1: string, p2: string, p3: string) => {
                return `${p1}${convertToLink({ link: p3, quote: p2, path, slug })}`;
            })
    );
}
