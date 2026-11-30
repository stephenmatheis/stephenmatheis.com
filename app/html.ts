import { codeToHtml } from '@pierre/highlights';
import type { Lang, Theme } from '@pierre/highlights';
import { monoDark, monoLight } from './theme';
import { raw } from './raw';

export type Options = {
    file: string;
    lang?: Lang | (string & {});
    path?: string;
    themes?: {
        light?: Theme;
        dark?: Theme;
    };
};

export function html({ file, lang, path, themes }: Options) {
    const text = raw(file);
    const bytes = codeToHtml(text, {
        lang: lang || 'tsx',
        themes: {
            light: themes?.light || monoLight,
            dark: themes?.dark || monoDark,
        },
        defaultColor: 'light-dark()',
    });

    function convertToLink(link: string, quote: string, label = `${quote}${link}${quote}`) {
        if (link.split('/')[0] === 'next') {
            return label;
        }

        // const slug = link.toLowerCase().replace('@/', '/').replace('./', '/');
        const slug = link
            // .toLowerCase()
            .replace('@/', '/')
            .replace('./', path ? `${path}/` : '');

        return `<a href="${slug}">${label}</a>`;
    }

    function separateAndConvertNamesToLinks(names: string, link: string, quote: string) {
        return names.replace(/\b(?!type\b|as\b)(\w+)/g, (name) => convertToLink(link, quote, name));
    }

    return (
        new TextDecoder()
            .decode(bytes)
            // External links
            .replace(/(https?:\/\/[^\s<"']+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>')
            // Internal routes
            .replace(/(['"])((?:<[^>]+>)*)(\/[a-zA-Z0-9/_-]*)((?:<[^>]+>)*)\1/g, '$1$2<a href="$3">$3</a>$4$1')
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
                    const directPart = direct ? `${convertToLink(link, quote, direct)}${comma}` : '';

                    return `${prefix}${directPart}{${separateAndConvertNamesToLinks(names, link, quote)}}${from}${convertToLink(link, quote)}`;
                },
            )
            // Direct imports
            .replace(
                /(\bimport[^\S\r\n]+(?:type[^\S\r\n]+)?)(\w+)([^\S\r\n]+from[^\S\r\n]+)(['"])([^'"\r\n]+)\4/g,
                (_match, p1: string, p2: string, p3: string, p4: string, p5: string) =>
                    `${p1}${convertToLink(p5, p4, p2)}${p3}${convertToLink(p5, p4)}`,
            )
            // Unnamed imports
            .replace(
                /(\bimport[^\S\r\n]+)(['"])([^'"\r\n]+)\2/g,
                (_match, p1: string, p2: string, p3: string) => `${p1}${convertToLink(p3, p2)}`,
            )
    );
}
