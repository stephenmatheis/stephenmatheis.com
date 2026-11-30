import React, { ReactNode } from 'react';
import styles from './Cloaked.module.scss';

type CloakedOptions = {
    children: ReactNode;
};

export function Cloaked({ children }: CloakedOptions) {
    return <div className={styles.cloaked}>{children}</div>;
}
