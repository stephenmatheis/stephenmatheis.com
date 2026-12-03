import { Fragment } from 'react';
import { codeToTokens, type ThemedToken } from '@pierre/highlights';
import { definitionLinks } from '@/app/definitions';
import { routeLinks, urlLinks, type Link } from '@/app/links';
import { raw } from '@/app/raw';
import { monoDark, monoLight, mutedDark, mutedLight } from '@/app/theme';
import styles from './CodeView.module.scss';

type CodeViewProps = {
    file: string;
    lang: string;
    muted?: boolean;
};

type Piece = {
    token: ThemedToken;
    text: string;
};

type Run = {
    link?: Link;
    pieces: Piece[];
};

function runsFor(line: ThemedToken[], links: Link[]) {
    const runs: Run[] = [];

    for (const token of line) {
        for (let index = 0; index < token.content.length; index++) {
            const position = token.offset + index;
            const link = links.find((candidate) => candidate.start <= position && position < candidate.end);

            let run = runs.at(-1);

            if (!run || run.link !== link) {
                run = { link, pieces: [] };
                runs.push(run);
            }

            let piece = run.pieces.at(-1);

            if (!piece || piece.token !== token) {
                piece = { token, text: `` };
                run.pieces.push(piece);
            }

            piece.text += token.content[index];
        }
    }

    return runs;
}

export function CodeView({ file, lang, muted = false }: CodeViewProps) {
    const source = raw(file);
    const links = [...urlLinks(source), ...(lang === 'html' ? routeLinks(source) : []), ...definitionLinks(file)];
    const { tokens, fg } = codeToTokens(source, {
        lang,
        themes: muted ? { light: mutedLight, dark: mutedDark } : { light: monoLight, dark: monoDark },
        defaultColor: 'light-dark()',
    });

    return (
        <div className={styles['code-block']}>
            <pre style={{ color: fg }}>
                <code>
                    {tokens.map((line, lineIndex) => (
                        <Fragment key={lineIndex}>
                            {lineIndex > 0 && '\n'}
                            <span id={`L${lineIndex + 1}`}>
                                {runsFor(line, links).map((run, runIndex) => {
                                    // URL and route links show the link color; plain code and definitions keep their token colors
                                    const keepsTokenColor = !run.link || run.link.kind === 'definition';
                                    const spans = run.pieces.map((piece, pieceIndex) => (
                                        <span
                                            key={pieceIndex}
                                            style={keepsTokenColor ? piece.token.htmlStyle : undefined}
                                        >
                                            {piece.text}
                                        </span>
                                    ));

                                    if (!run.link) {
                                        return <Fragment key={runIndex}>{spans}</Fragment>;
                                    }

                                    const isUrl = run.link.kind === 'url';

                                    return (
                                        <a
                                            key={runIndex}
                                            href={run.link.href}
                                            className={run.link.kind === 'definition' ? styles.definition : undefined}
                                            target={isUrl ? '_blank' : undefined}
                                            rel={isUrl ? 'noopener noreferrer' : undefined}
                                        >
                                            {spans}
                                        </a>
                                    );
                                })}
                            </span>
                        </Fragment>
                    ))}
                </code>
            </pre>
        </div>
    );
}
