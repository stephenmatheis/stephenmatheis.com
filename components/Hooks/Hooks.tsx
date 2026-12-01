'use client';

import { useFavicon } from '@/hooks/useFavicon';
import { useKeys } from '@/hooks/useKeys';
import { useTitle } from '@/hooks/useTitle';

export function Hooks() {
    useFavicon();
    useTitle();
    useKeys();

    return null;
}
