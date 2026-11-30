import { codeToHtml } from '@pierre/highlights';
import type { Lang, Theme } from '@pierre/highlights';
import { monoDark, monoLight } from './theme';
import { raw } from './raw';

export type Options = {
    file: string;
    lang?: Lang | (string & {});
    themes?: {
        light?: Theme;
        dark?: Theme;
    };
};

function linkImport(specifier: string, quote: string, label = `${quote}${specifier}${quote}`) {
    if (specifier.split('/')[0] === 'next') {
        return label;
    }

    const slug = specifier.toLowerCase().replace('@/', '').replace('./', '');

    return `<a href="${slug}">${label}</a>`;
}

export function html({ file, lang, themes }: Options) {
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
            .replace(/(https?:\/\/[^\s<"']+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>')
            .replace(/(['"])((?:<[^>]+>)*)(\/[a-zA-Z0-9/_-]*)((?:<[^>]+>)*)\1/g, '$1$2<a href="$3">$3</a>$4$1')
            // Named imports
            .replace(
                /(\bimport[^{\r\n]*\{[^\S\r\n]*)(\w+)([^'"\r\n]*)(['"])([^'"\r\n]+)\4/g,
                (_match, p1: string, p2: string, p3: string, p4: string, p5: string) =>
                    `${p1}${linkImport(p5, p4, p2)}${p3}${linkImport(p5, p4)}`,
            )
            // Direct imports
            .replace(
                /(\bimport[^\S\r\n]+(?:type[^\S\r\n]+)?)(\w+)([^\S\r\n]+from[^\S\r\n]+)(['"])([^'"\r\n]+)\4/g,
                (_match, p1: string, p2: string, p3: string, p4: string, p5: string) =>
                    `${p1}${linkImport(p5, p4, p2)}${p3}${linkImport(p5, p4)}`,
            )
            // Unnamed imports
            .replace(
                /(\bimport[^\S\r\n]+)(['"])([^'"\r\n]+)\2/g,
                (_match, p1: string, p2: string, p3: string) => `${p1}${linkImport(p3, p2)}`,
            )
    );
}
