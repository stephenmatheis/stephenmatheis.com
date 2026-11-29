'use client';

import { useFavicon } from '@/hooks/useFavicon';
import { useTitle } from '@/hooks/useTitle';

export function Hooks() {
    useFavicon();
    useTitle();

    return null;
}
