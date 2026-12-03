import { API, SymbolFlags } from 'typescript/sync';
import {
    isExportDeclaration,
    isIdentifier,
    isImportDeclaration,
    isSourceFile,
    isStringLiteral,
} from 'typescript/ast/is';
import type { Node } from 'typescript/ast';
import { trackedFiles } from './files';
import type { Link } from './links';

type Range = {
    start: number;
    end: number;
};

export function definitionLinks(file: string): Link[] {
    if (!/\.(ts|tsx|mts)$/.test(file)) {
        return [];
    }

    const root = process.cwd();
    const config = `${root}/tsconfig.json`;
    const api = new API({ cwd: root });

    try {
        const project = api.createSnapshot({ openProjects: [config] }).getConfiguredProject(config);
        const sourceFile = project?.program.getSourceFile(`${root}/${file}`);

        if (!project || !sourceFile) {
            return [];
        }

        // Every name in the file, plus the path in each import and export
        const ranges: Range[] = [];

        function visit(node: Node): void {
            if (isIdentifier(node)) {
                ranges.push({ start: node.getStart(sourceFile), end: node.getEnd() });
            } else if (
                isStringLiteral(node) &&
                (isImportDeclaration(node.parent) || isExportDeclaration(node.parent))
            ) {
                ranges.push({ start: node.getStart(sourceFile) + 1, end: node.getEnd() - 1 });
            }

            node.forEachChild(visit);
        }

        visit(sourceFile);

        const repoPaths = new Map(trackedFiles().map((tracked) => [`${root}/${tracked}`.toLowerCase(), tracked]));
        const symbols = project.checker.getSymbolAtPosition(
            `${root}/${file}`,
            ranges.map((range) => range.start),
        );
        const links: Link[] = [];

        ranges.forEach((range, index) => {
            const found = symbols[index];
            const symbol = found && found.flags & SymbolFlags.Alias ? project.checker.getAliasedSymbol(found) : found;
            const handle = symbol?.declarations[0];
            const target = handle && repoPaths.get(handle.path.toLowerCase());
            const declaration = target && handle.resolve(project);

            if (!target || !declaration) {
                return;
            }

            if (isSourceFile(declaration)) {
                links.push({ ...range, href: `/code/${target}`, kind: 'definition' });
                return;
            }

            const declarationFile = declaration.getSourceFile();
            const name = (declaration as { name?: Node }).name;

            if (target === file && name?.getStart(declarationFile) === range.start) {
                return;
            }

            const line = declarationFile.text.slice(0, declaration.getStart(declarationFile)).split('\n').length;

            links.push({ ...range, href: `/code/${target}#L${line}`, kind: 'definition' });
        });

        return links;
    } finally {
        api.close();
    }
}
