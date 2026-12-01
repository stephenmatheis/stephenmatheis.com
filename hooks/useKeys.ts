'use client';

import { useEffect } from 'react';

export function useKeys() {
    useEffect(() => {
        function onKeydown(event: KeyboardEvent) {
            if (event.metaKey || event.ctrlKey) {
                console.log('mod down');

                document.body.classList.add('mod-held');
            }
        }

        function onKeyup(event: KeyboardEvent) {
            if (!event.metaKey || !event.metaKey) {
                console.log('mod up');

                document.body.classList.remove('mod-held');
            }
        }

        window.addEventListener('keydown', onKeydown);
        window.addEventListener('keyup', onKeyup);

        return () => {
            window.removeEventListener('keydown', onKeydown);
            window.removeEventListener('keyup', onKeyup);
        };
    }, []);
}
