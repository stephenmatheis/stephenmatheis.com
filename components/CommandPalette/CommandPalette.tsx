'use client';

import { useEffect, useMemo, useState } from 'react';
import styles from './CommandPalette.module.scss';
import Fuse from 'fuse.js';

const commands = [
    {
        label: 'Copy',
        action() {
            alert('copied');
        },
    },
    {
        label: 'Two',
        action() {
            alert('two');
        },
    },
    {
        label: 'Three',
        action() {
            alert('three');
        },
    },
];

export function CommandPalette() {
    const [showPalette, setShowPalette] = useState<boolean>(false);
    const [selectedCommand, setSelectedCommand] = useState<number>(0);
    const [query, setQuery] = useState<string>('');

    const fuse = useMemo(() => {
        return new Fuse(commands, {
            keys: ['label'],
            // threshold: 0.4, // default is .6 (https://www.fusejs.io/fuzzy-search.html#controlling-fuzziness)
        });
    }, []);

    const results = query ? fuse.search(query) : [];

    const filteredCommands = results.length > 0 ? results.map(({ item }) => item) : commands;

    useEffect(() => {
        function togglePalette(event: KeyboardEvent) {
            if (event.shiftKey && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'p') {
                event.preventDefault();

                setShowPalette(true);

                return;
            }

            if (event.key == 'Escape') {
                event.preventDefault();

                setShowPalette(false);

                return;
            }
        }

        window.addEventListener('keydown', togglePalette);

        return () => {
            window.removeEventListener('keydown', togglePalette);
        };
    }, []);

    if (!showPalette) {
        return null;
    }

    return (
        <div
            className={styles['command-palette']}
            role="menu"
            tabIndex={0}
            onKeyDown={(event: React.KeyboardEvent) => {
                if (event.key === 'ArrowDown') {
                    event.preventDefault();

                    setSelectedCommand((prev) => {
                        if (prev === commands.length - 1) {
                            return 0;
                        }

                        return prev + 1;
                    });

                    return;
                }

                if (event.key === 'ArrowUp') {
                    event.preventDefault();

                    setSelectedCommand((prev) => {
                        if (prev === 0) {
                            return commands.length - 1;
                        }

                        return prev - 1;
                    });

                    return;
                }

                if (event.key === 'Enter') {
                    event.preventDefault();

                    const command = commands[selectedCommand];

                    if (!command || !command.action) return;

                    command.action();

                    setShowPalette(false);

                    return;
                }
            }}
        >
            <div className={styles.field}>
                <input
                    type="text"
                    name="search"
                    autoFocus
                    value={query}
                    onChange={(event) => {
                        setQuery(event.target.value);
                    }}
                />
            </div>
            <div className={styles.commands}>
                {filteredCommands.map(({ label }, index) => {
                    return (
                        <div
                            key={index}
                            className={`${styles.command}${selectedCommand === index ? ` ${styles.selected}` : ''}`}
                        >
                            {label}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
