import { writeFileSync } from 'node:fs';
import { archive, live, type Version } from './versions.mts';

function siteUrl(version: Version) {
    return version === live ? 'https://stephenmatheis.com' : `https://v${version.number}.stephenmatheis.com`;
}

function codeUrl(version: Version) {
    return `${repoUrl}/tree/${version.branch}`;
}

function tableLine(cells: string[]) {
    return `| ${cells.map((cell, column) => cell.padEnd(tableColumnWidths[column])).join(' | ')} |`;
}

const repoUrl = 'https://github.com/stephenmatheis/stephenmatheis.com';
const readmeUrl = new URL('../README.md', import.meta.url);
const newestFirst = [...archive].sort((a, b) => b.number - a.number);
const everyVersion = [live, ...newestFirst];
const tableHeadings = ['Version', 'Name', 'Link', 'Code'];
const tableRows = everyVersion.map((version) => [
    `v${version.number}`,
    version.name,
    siteUrl(version),
    codeUrl(version),
]);
const tableColumnWidths = tableHeadings.map((heading, column) =>
    Math.max(heading.length, ...tableRows.map((row) => row[column].length)),
);
const tableSeparator = tableColumnWidths.map((width) => '-'.repeat(width));

const content = `# README

${[tableHeadings, tableSeparator, ...tableRows].map(tableLine).join('\n')}
`;

writeFileSync(readmeUrl, content);

console.log(`Generated README.md (${everyVersion.length} versions)`);
