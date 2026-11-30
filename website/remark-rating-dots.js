// A5
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) A5 contributors

// The docs write ratings as 🟢 🟡 🔴, which read well as Markdown (and in
// /llms.txt, built from the Markdown sources), but render as emoji that look
// unlike the flat dots of the comparison table. This remark plugin draws them
// as the same dots on the website (see .rating-dot in src/styles.css)

const RATINGS = {'🟢': 'green', '🟡': 'yellow', '🔴': 'red'};
const LABELS = {green: 'Good', yellow: 'Partial', red: 'Poor'};
const SPLIT = /(🟢|🟡|🔴)/u;

function dot(rating) {
  const attribute = (name, value) => ({type: 'mdxJsxAttribute', name, value});
  return {
    type: 'mdxJsxTextElement',
    name: 'span',
    attributes: [
      attribute('className', `rating-dot rating-dot--${rating}`),
      attribute('role', 'img'),
      attribute('aria-label', LABELS[rating])
    ],
    children: []
  };
}

function remarkRatingDots() {
  const visit = node => {
    if (!node.children) return;
    const children = [];
    for (const child of node.children) {
      if (child.type === 'text' && SPLIT.test(child.value)) {
        for (const part of child.value.split(SPLIT)) {
          if (part) children.push(RATINGS[part] ? dot(RATINGS[part]) : {type: 'text', value: part});
        }
      } else {
        visit(child);
        children.push(child);
      }
    }
    node.children = children;
  };
  return visit;
}

module.exports = {remarkRatingDots};
