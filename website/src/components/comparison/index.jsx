// A5
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) A5 contributors

import React, {useEffect, useRef, useState} from 'react';
import styled from 'styled-components';
import data from './data.json';

// JSON modules only have a default export
const {groups, criteria, grids} = data;

// docs/comparison.md also holds the table as Markdown, written from the
// same data by website/comparison-plugin, for /llms.txt

// Defined in styles.css, shared with the dots drawn for 🟢 🟡 🔴 in the docs
const RATING_COLORS = {green: 'var(--rating-green)', yellow: 'var(--rating-yellow)', red: 'var(--rating-red)'};
const RATING_LABELS = {green: 'Good', yellow: 'Partial', red: 'Poor'};
// Ratings plot and sort as 1-3
const RATING_SCORES = {red: 1, yellow: 2, green: 3};
const MAX_SCORE = 3;
const REFERENCE = grids[0];

// Criteria in each group, in order
const GROUPS = groups.map(group => ({...group, criteria: criteria.filter(c => c.group === group.key)}));
// The first criterion of each group after the first, which a divider separates
// from the group before
const GROUP_STARTS = new Set(GROUPS.slice(1).map(group => group.criteria[0].key));
// Criteria of the groups left out when the page loads
const INITIALLY_EXCLUDED = GROUPS.filter(group => !group.included).flatMap(group => group.criteria.map(c => c.key));

// A grid's rating for a criterion: either a rating ("green") or, with the
// reason for it, {rating, note}
function getRating(grid, criterion) {
  const value = grid[criterion.key];
  return typeof value === 'string' ? {rating: value} : value;
}

function getScore(grid, criterion) {
  return RATING_SCORES[getRating(grid, criterion).rating];
}

// Hover text for a rating: the reason for it if given, else what it means
function ratingText(grid, criterion) {
  const {rating, note} = getRating(grid, criterion);
  return `${RATING_LABELS[rating]}: ${note ?? criterion.levels[rating]}`;
}

const Swatch = styled.span`
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  vertical-align: middle;
  background: ${props => props.$color};
`;

const Table = styled.table`
  display: table;
  width: 100%;
  font-size: 13px;
  th,
  td {
    padding: 8px 5px;
  }
  th {
    vertical-align: bottom;
  }
  td {
    text-align: center;
  }
  td:first-child {
    text-align: left;
    font-weight: bold;
  }
  .group-start {
    border-left: 2px solid var(--ifm-color-emphasis-500);
  }
  .disabled {
    opacity: 0.35;
    filter: grayscale(1);
  }
`;

const HeaderButton = styled.button`
  all: unset;
  cursor: pointer;
  white-space: nowrap;
  &:focus-visible {
    outline: 2px solid var(--ifm-color-primary);
  }
`;

// Criterion headers read bottom to top, so the columns are only as wide as
// their dots
const VerticalButton = styled(HeaderButton)`
  writing-mode: vertical-rl;
  transform: rotate(180deg);
`;

const Toggle = styled.th`
  font-weight: normal;
  font-size: 12px;
  color: var(--ifm-color-emphasis-700);
  input {
    margin: 0;
    cursor: pointer;
    vertical-align: middle;
  }
`;

// The id of a criterion's glossary entry, written by comparison-plugin
function glossaryId(criterion) {
  return `glossary-${criterion.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

// A criterion's glossary entry as plain text, for the "?" link's hover text:
// without the sentences pointing to links, which a tooltip can't hold (as
// comparison-plugin writes it for the criteria tables)
function glossaryText(criterion) {
  return criterion.glossary
    .split(/(?<=\.)\s+/)
    .filter(sentence => !sentence.includes(']('))
    .join(' ');
}

// A criterion header: the "?" link to its glossary entry above the label
const CriterionHeader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  & > a {
    margin-left: 0;
  }
`;

function Value({grid, criterion}) {
  const label = ratingText(grid, criterion);
  const {rating} = getRating(grid, criterion);
  return <Swatch $color={RATING_COLORS[rating]} title={label} aria-label={label} role="img" />;
}

// Rotating a vertical header turns its arrow upside down
function sortArrow(sort, key, vertical = false) {
  if (sort?.key !== key) return '';
  return sort.descending !== vertical ? ' ▼' : ' ▲';
}

function columnClass(criterion, disabled) {
  const classes = [];
  if (GROUP_STARTS.has(criterion.key)) classes.push('group-start');
  if (disabled.has(criterion.key)) classes.push('disabled');
  return classes.join(' ') || undefined;
}

function sortGrids(sort) {
  if (!sort) return grids;
  const criterion = criteria.find(c => c.key === sort.key);
  const sign = sort.descending ? -1 : 1;
  // Stable, so ties keep the order of the data
  return [...grids].sort((a, b) => {
    if (criterion) return sign * (getScore(a, criterion) - getScore(b, criterion));
    return sign * a.name.localeCompare(b.name);
  });
}

// <GridComparison>: the table, sortable by any column, with a checkbox to
// leave each criterion out, and a radar diagram per grid of the criteria left
// in. Its children (the same table in Markdown) are only
// for /llms.txt
export function GridComparison() {
  const [sort, setSort] = useState(null);
  const [disabled, setDisabled] = useState(() => new Set(INITIALLY_EXCLUDED));

  // Best first on the first click, then reverse
  const toggleSort = key =>
    setSort(sort?.key === key ? {key, descending: !sort.descending} : {key, descending: key !== 'name'});
  const toggleCriterion = key =>
    setDisabled(previous => {
      const next = new Set(previous);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });

  const enabled = criteria.filter(c => !disabled.has(c.key));
  const sorted = sortGrids(sort);

  return (
    <>
      <div style={{overflowX: 'auto'}}>
        <Table>
          <thead>
            <tr>
              <th>
                <HeaderButton onClick={() => toggleSort('name')}>Grid{sortArrow(sort, 'name')}</HeaderButton>
              </th>
              {criteria.map(criterion => (
                <th key={criterion.key} className={columnClass(criterion, disabled)}>
                  <CriterionHeader>
                    <a
                      href={`#${glossaryId(criterion)}`}
                      title={glossaryText(criterion)}
                      aria-label={`What is ${criterion.label}?`}
                    >
                      ?
                    </a>
                    <VerticalButton onClick={() => toggleSort(criterion.key)}>
                      {criterion.label}
                      {sortArrow(sort, criterion.key, true)}
                    </VerticalButton>
                  </CriterionHeader>
                </th>
              ))}
            </tr>
            <tr>
              <Toggle>Include</Toggle>
              {criteria.map(criterion => (
                <Toggle key={criterion.key} className={GROUP_STARTS.has(criterion.key) ? 'group-start' : undefined}>
                  <input
                    type="checkbox"
                    aria-label={`Include ${criterion.label}`}
                    checked={!disabled.has(criterion.key)}
                    onChange={() => toggleCriterion(criterion.key)}
                  />
                </Toggle>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map(grid => (
              <tr key={grid.name}>
                <td>
                  <a href={grid.url}>{grid.name}</a>
                </td>
                {criteria.map(criterion => (
                  <td key={criterion.key} className={columnClass(criterion, disabled)}>
                    <Value grid={grid} criterion={criterion} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
      <Radars grids={sorted} criteria={enabled} />
    </>
  );
}

// No gaps, so the shading of alternate rows (see Radars) runs across each row
const RadarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  margin: 16px 0 8px;
`;

const RadarCard = styled.figure`
  margin: 0;
  padding: 12px 0;
  text-align: center;
  background: ${props => (props.$shaded ? 'var(--ifm-color-emphasis-100)' : 'transparent')};
  figcaption {
    font-weight: bold;
    line-height: 1.2;
  }
  svg {
    width: 100%;
    max-width: 280px;
    overflow: visible;
  }
`;

const Note = styled.p`
  font-size: 14px;
  color: var(--ifm-color-emphasis-700);
`;

const SIZE = 240;
const RADIUS = 72;
const LABEL_RADIUS = RADIUS + 14;
// Room either side for the axis labels, and just enough above and below them
// (half their height) that each caption sits close under its own diagram
const PAD = 24;
const MARGIN = 6;
const TOP = SIZE / 2 - LABEL_RADIUS - MARGIN;
const HEIGHT = 2 * (LABEL_RADIUS + MARGIN);
const MIN_AXES = 3;

function polar(index, count, radius) {
  const angle = (2 * Math.PI * index) / count - Math.PI / 2;
  return [SIZE / 2 + radius * Math.cos(angle), SIZE / 2 + radius * Math.sin(angle)];
}

function shape(grid, axes) {
  return axes.map((criterion, i) => polar(i, axes.length, (RADIUS * getScore(grid, criterion)) / MAX_SCORE));
}

function toPoints(points) {
  return points.map(p => p.join(',')).join(' ');
}

function Radar({grid, axes, shaded}) {
  const n = axes.length;
  const points = shape(grid, axes);
  return (
    <RadarCard $shaded={shaded}>
      <svg viewBox={`${-PAD} ${TOP} ${SIZE + 2 * PAD} ${HEIGHT}`} role="img" aria-label={`${grid.name} radar diagram`}>
        {Object.values(RATING_SCORES).map(score => (
          <polygon
            key={score}
            points={toPoints(axes.map((_, i) => polar(i, n, (RADIUS * score) / MAX_SCORE)))}
            fill="none"
            stroke="var(--ifm-color-emphasis-300)"
            strokeWidth={score === MAX_SCORE ? 1 : 0.5}
          />
        ))}
        {axes.map((criterion, i) => {
          const [x, y] = polar(i, n, RADIUS);
          const [lx, ly] = polar(i, n, LABEL_RADIUS);
          const anchor = Math.abs(lx - SIZE / 2) < 1 ? 'middle' : lx < SIZE / 2 ? 'end' : 'start';
          return (
            <g key={criterion.key}>
              <line
                x1={SIZE / 2}
                y1={SIZE / 2}
                x2={x}
                y2={y}
                stroke="var(--ifm-color-emphasis-300)"
                strokeWidth={0.5}
              />
              <text
                x={lx}
                y={ly}
                textAnchor={anchor}
                dominantBaseline="middle"
                fontSize={10}
                fill="var(--ifm-color-emphasis-700)"
              >
                {criterion.label}
              </text>
            </g>
          );
        })}
        {grid !== REFERENCE && (
          <polygon
            points={toPoints(shape(REFERENCE, axes))}
            fill="none"
            stroke="var(--ifm-color-emphasis-600)"
            strokeWidth={1.5}
            strokeDasharray="4 3"
            strokeLinejoin="round"
          />
        )}
        <polygon
          points={toPoints(points)}
          fill="var(--ifm-color-primary)"
          fillOpacity={0.2}
          stroke="var(--ifm-color-primary)"
          strokeWidth={2}
          strokeLinejoin="round"
        />
        {axes.map((criterion, i) => {
          const color = RATING_COLORS[getRating(grid, criterion).rating];
          const text = `${criterion.label}\n${ratingText(grid, criterion)}`;
          return (
            <circle
              key={criterion.key}
              cx={points[i][0]}
              cy={points[i][1]}
              r={4}
              fill={color}
              stroke="var(--ifm-background-color)"
              strokeWidth={2}
            >
              <title>{text}</title>
            </circle>
          );
        })}
      </svg>
      <figcaption>{grid.name}</figcaption>
    </RadarCard>
  );
}

// The number of columns the grid lays out, which depends on its width.
// Measured again when the grid reappears, after too few criteria hid it
function useColumns(ref, visible) {
  const [columns, setColumns] = useState(1);
  useEffect(() => {
    const grid = ref.current;
    if (!grid) return undefined;
    const update = () => setColumns(getComputedStyle(grid).gridTemplateColumns.split(' ').length);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(grid);
    return () => observer.disconnect();
  }, [ref, visible]);
  return columns;
}

function Radars({grids: shown, criteria: axes}) {
  // Alternate rows are shaded, so each caption reads as part of its row
  const gridRef = useRef(null);
  const visible = axes.length >= MIN_AXES;
  const columns = useColumns(gridRef, visible);
  if (!visible) {
    return <Note>Include at least {MIN_AXES} criteria to draw the radar diagrams.</Note>;
  }
  return (
    <>
      <RadarGrid ref={gridRef}>
        {shown.map((grid, i) => (
          <Radar key={grid.name} grid={grid} axes={axes} shaded={Math.floor(i / columns) % 2 === 1} />
        ))}
      </RadarGrid>
      <Note>
        Ratings are plotted on three rings, from 🔴 innermost to 🟢 outermost. The dashed outline is {REFERENCE.name},
        for comparison.
      </Note>
    </>
  );
}
