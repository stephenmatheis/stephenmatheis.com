export type Link = {
    start: number;
    end: number;
    href: string;
    kind: 'url' | 'route' | 'definition';
};

export function urlLinks(source: string): Link[] {
    return [...source.matchAll(/https?:\/\/[^\s<>"')]+/g)].map((match) => ({
        start: match.index,
        end: match.index + match[0].length,
        href: match[0],
        kind: 'url',
    }));
}

export function routeLinks(source: string): Link[] {
    return [...source.matchAll(/(['"])(\/[a-zA-Z0-9/_.-]*)\1/g)].map((match) => ({
        start: match.index + 1,
        end: match.index + 1 + match[2].length,
        href: match[2],
        kind: 'route',
    }));
}

export function codeHref(segments: string[]) {
    return ['/code', ...segments].join('/');
}
