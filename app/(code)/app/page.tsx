import styles from './page.module.scss';

// TODO: Create tree from object array, with links.
const tree = `app/
├── ../
├── (code)/
│   └── <...>
├── (demos)/
│   └── <...>
├── (routes)/
│   └── <...>
├── fonts/
│   └── <...>
├── client.tsx
├── globals.scss
├── html.ts
├── layout.tsx
├── nav.md
├── not-found.tsx
├── page.tsx
├── raw.ts
└── theme.ts`;

export default function Page() {
    return (
        <div className={styles.page}>
            <section>
                <pre>{tree}</pre>
            </section>
        </div>
    );
}
