'use client';

import { useEffect } from 'react';

export function Client() {
    useEffect(() => {
        console.log('root client');
    }, []);

    return null;
}
