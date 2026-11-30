'use client';

import { useEffect } from 'react';

export function Client() {
    useEffect(() => {
        console.log('blank client');
    }, []);

    return null;
}
