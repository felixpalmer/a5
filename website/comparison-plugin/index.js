// A5
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) A5 contributors

// Writes the comparison table and criteria of docs/comparison.md from
// website/src/components/comparison/data.json, so the page is plain
// Markdown (readable in /llms.txt) with the data as the single source of
// truth. Runs whenever the site loads, and again when the data changes under
// `docusaurus start`. Only the text between the BEGIN and END markers is
// replaced

const fs = require('fs');

const ICONS = {green: '🟢', yellow: '🟡', red: '🔴'};
const RATINGS = {green: '🟢 Good', yellow: '🟡 Partial', red: '🔴 Poor'};

// The id of a criterion's glossary entry (as <GridComparison> links to it)
function glossaryId(criterion) {
  return `glossary-${criterion.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

// A criterion's glossary entry as plain text, for the "?" links' hover text:
// without the sentences pointing to links, which a tooltip can't hold
function glossaryText(criterion) {
  return criterion.glossary
    .split(/(?<=\.)\s+/)
    .filter(sentence => !sentence.includes(']('))
    .join(' ')
    .replace(/"/g, "'");
}

// A grid's rating for a criterion: either a rating ("green") or, with the
// reason for it, {rating, note}
function cell(value) {
  if (typeof value === 'string') return RATINGS[value];
  return `${RATINGS[value.rating]} (${value.note})`;
}

function table({criteria, grids}) {
  const rows = [
    ['Grid', ...criteria.map(c => c.label)],
    criteria.map(() => '---').concat('---'),
    ...grids.map(grid => [`[${grid.name}](${grid.url})`, ...criteria.map(c => cell(grid[c.key]))])
  ];
  return rows.map(row => `| ${row.join(' | ')} |`).join('\n');
}

// One table per group of criteria, under the group's heading
function criteriaList({groups, criteria}) {
  return groups
    .map(group => {
      const rows = [
        ['Criterion', ...Object.values(RATINGS)],
        ['---', '---', '---', '---'],
        ...criteria
          .filter(c => c.group === group.key)
          .map(c => [
            `**${c.label}** [?](#${glossaryId(c)} "${glossaryText(c)}")`,
            // A criterion may skip a rating, such as a yes/no one with no Partial
            ...Object.keys(ICONS).map(rating => c.levels[rating] ?? '—')
          ])
      ];
      return `### ${group.label}\n\n${rows.map(row => `| ${row.join(' | ')} |`).join('\n')}`;
    })
    .join('\n\n');
}

// The criteria in alphabetical order, each with an anchor the "?" links point to
function glossary({criteria}) {
  return [...criteria]
    .sort((a, b) => a.label.localeCompare(b.label))
    .map(c => `- <a id="${glossaryId(c)}" />**${c.label}**: ${c.glossary}`)
    .join('\n');
}

const SECTIONS = {table, criteria: criteriaList, glossary};

// Replaces each `{/* BEGIN generated: <name> */}` ... `{/* END generated: <name> */}`
// region with the output of SECTIONS[name]
function render(page, data) {
  return page.replace(
    /(\{\/\* BEGIN generated: (\w+) .*?\*\/\}\n)[\s\S]*?(\{\/\* END generated: \2 \*\/\})/g,
    (match, begin, name, end) => `${begin}\n${SECTIONS[name](data)}\n\n${end}`
  );
}

function update({page, data}) {
  const source = fs.readFileSync(page, 'utf8');
  const output = render(source, JSON.parse(fs.readFileSync(data, 'utf8')));
  if (output !== source) fs.writeFileSync(page, output);
}

module.exports = function dggsComparisonPlugin(context, options) {
  // Before the docs plugin reads the page
  update(options);
  return {
    name: 'comparison-plugin',
    getPathsToWatch() {
      return [options.data];
    },
    async loadContent() {
      update(options);
    }
  };
};
