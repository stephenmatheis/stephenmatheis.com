'use client';

import { useEffect } from 'react';
import { fizzBuzz } from './fizzbuzz';

export function useFizzBuzz() {
    useEffect(() => {
        const win = window as Window & { fizzBuzz?: typeof fizzBuzz };

        win.fizzBuzz = fizzBuzz;

        console.log(`\nCall fizzBuzz(); to see the results.\n\n`);

        return () => {
            delete win.fizzBuzz;
        };
    }, []);
}
