---
description: "How A5 compares with other spatial grids (H3, S2, Geohash, Quadkey, rHEALPix and IGEO7) on adoption, API, coverage, equal area, resolution, aperture, hierarchy, continuity, topology, neighbors and compactness."
---

# Comparison

This page compares A5 to other grid systems, by giving a score (🟢 Good, 🟡 Partial or 🔴 Poor) on a number of [criteria](#criteria). The ratings are deliberately coarse, to provide an overview at a glance.

The [Criteria](#criteria) are split into _Essential_ and _Workflow-Specific_, with only the _Essential_ criteria being shown by default. You can enable/disable the criteria at will to adjust the comparison to best fit your use case.

## Scores

<GridComparison>

{/* BEGIN generated: table from website/src/components/comparison/data.json */}

| Grid | Adoption | API | Equal-area | Aperture | Hierarchy | Continuity | Coverage | Resolution | Single topology | Neighbors | Compactness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [A5](https://a5geo.org) | 🟡 Partial | 🟢 Good | 🟢 Good | 🟢 Good | 🔴 Poor | 🟢 Good | 🟢 Good | 🟢 Good (0.3 cm² at resolution 30) | 🟢 Good (All pentagons) | 🟡 Partial | 🟡 Partial |
| [H3](https://h3geo.org) | 🟢 Good | 🟢 Good | 🔴 Poor | 🟡 Partial | 🟡 Partial | 🔴 Poor | 🟢 Good | 🔴 Poor (0.9 m² at resolution 15) | 🟡 Partial (Hexagons, plus 12 pentagons at every resolution) | 🟢 Good | 🟢 Good |
| [S2](https://s2geometry.io) | 🟢 Good | 🟢 Good | 🔴 Poor | 🟢 Good | 🟢 Good | 🟢 Good | 🟢 Good | 🟢 Good (0.74 cm² at level 30) | 🟢 Good (All quadrilaterals) | 🔴 Poor | 🟡 Partial |
| [Geohash](https://en.wikipedia.org/wiki/Geohash) | 🟢 Good | 🔴 Poor (A public-domain algorithm with many independent libraries) | 🔴 Poor | 🔴 Poor | 🟢 Good | 🔴 Poor | 🟢 Good | 🟡 Partial (7 cm² at the equator, with 12 characters) | 🔴 Poor (Rectangles, but the cells touching the poles are triangles, more of them at each resolution) | 🔴 Poor | 🔴 Poor |
| [Quadkey](https://learn.microsoft.com/en-us/bingmaps/articles/bing-maps-tile-system) | 🟢 Good | 🟡 Partial (Microsoft publishes sample conversion code only; CARTO's quadbin-py, for its Quadbin variant, has everything but compaction) | 🔴 Poor | 🟢 Good | 🟢 Good | 🔴 Poor | 🔴 Poor (Web Mercator stops at 85.05° north and south, leaving out the poles) | 🔴 Poor (0.36 m² at the equator, at Quadbin zoom 26) | 🟢 Good (All squares on the Web Mercator map, which stops short of the poles) | 🔴 Poor | 🟡 Partial |
| [rHEALPix](https://github.com/manaakiwhenua/rhealpixdggs-py) | 🟡 Partial | 🟢 Good (rhealpixdggs-py, the reference implementation of the OGC standard) | 🟢 Good | 🔴 Poor (9 by default; 4 with the optional 2×2 subdivision) | 🟢 Good | 🔴 Poor | 🟢 Good | 🔴 Poor (51 cm² at level 17) | 🔴 Poor (Mostly quadrilaterals, plus a round cap cell at each pole and triangular dart cells; only quadrilaterals with the optional 2×2 subdivision) | 🔴 Poor | 🟡 Partial |
| [IGEO7](https://igeo7.org) | 🔴 Poor | 🟢 Good (Official Python API; point indexing and polygon filling run the DGGRID program) | 🟡 Partial | 🟡 Partial | 🟡 Partial | 🔴 Poor | 🟢 Good | 🟡 Partial (6.4 cm² at resolution 20) | 🟡 Partial (Hexagons, plus 12 pentagons at every resolution) | 🟢 Good | 🟢 Good |

{/* END generated: table */}

</GridComparison>

## Criteria

{/* BEGIN generated: criteria from website/src/components/comparison/data.json */}

### Essential criteria

| Criterion | 🟢 Good | 🟡 Partial | 🔴 Poor |
| --- | --- | --- | --- |
| **Adoption** [?](#glossary-adoption "How widely a system is supported in data platforms and tools. Can you use it where your data already lives?") | Built into major data platforms, such as BigQuery, Snowflake or Databricks | Available in open tools and formats, such as DuckDB, QGIS or GeoParquet | Used mainly in research and demos |
| **API** [?](#glossary-api "What the grid's official software can do beyond converting between coordinates and cells: moving between resolutions, finding neighbors, filling polygons with cells and compacting sets of cells.") | The grid's official software does indexing, hierarchy, neighbors, polygon filling and compaction | Official software does some of these | No official software |
| **Equal-area** [?](#glossary-equal-area "Whether all cells at a resolution have the same area. With unequal cells, counts and sums per cell are biased towards the larger cells.") | True equal-area: every cell at a resolution has the same area | Pseudo equal-area: equal-area apart from exceptions, such as the 12 pentagons of hexagonal grids | Not equal-area |
| **Aperture** [?](#glossary-aperture "How many times more cells each resolution has than the one above. A smaller aperture gives more resolutions, so more choice of cell size.") | 4: cell edges halve at each resolution, matching the zoom levels of web maps | 5-7: fewer resolutions to choose from, which don't line up with web map zoom levels | 8 or more: large jumps in cell size between resolutions |
| **Hierarchy** [?](#glossary-hierarchy "How the cells at the next finer resolution (a cell's children) relate to the cell (their parent). Rolling data up to coarser cells is only exact when the children subdivide their parent.") | Exact: children subdivide their parent exactly | Children's centers lie inside their parent | Some children's centers lie outside their parent |
| **Continuity** [?](#glossary-continuity "Whether the space-filling curve that orders the cell IDs is continuous. A continuous curve has no large jumps between consecutive cell IDs, which algorithms such as polygon filling exploit to greatly improve performance.") | Continuous: consecutive IDs are always nearby cells, with no large jumps in the space-filling curve | — | Discontinuous: the space-filling curve can make large jumps between consecutive IDs |

### Workflow-specific criteria

| Criterion | 🟢 Good | 🟡 Partial | 🔴 Poor |
| --- | --- | --- | --- |
| **Coverage** [?](#glossary-coverage "Whether the grid covers the whole globe, including the poles.") | The whole globe, including the poles | — | Parts of the globe, such as the poles, are not covered |
| **Resolution** [?](#glossary-resolution "The size of the finest cells that the grid's 64-bit index can encode.") | Finest cells of 1 cm² or smaller, at the top resolution a 64-bit index can encode | Finest cells smaller than 10 cm² | Finest cells of 10 cm² or larger |
| **Single topology** [?](#glossary-single-topology "Whether every cell has the same number of edges.") | Every cell has the same number of edges | Every cell has the same number of edges apart from a fixed number of exceptions | Cells with other numbers of edges, more of them at each resolution |
| **Neighbors** [?](#glossary-neighbors "How cells touch the cells around them. Edge-only neighbors are best for convolutions and flow simulation.") | Edge-only neighbors | Majority of neighbors share an edge; minority touch only at a corner | As many neighbors touch only at a corner as share an edge |
| **Compactness** [?](#glossary-compactness "How close the cells are to circles, measured by the isoperimetric quotient (IPQ, 4π · area / perimeter²; 1 for a circle).") | IPQ compactness above 0.8 (hexagonal grids) | IPQ compactness in the 0.7-0.8 range | IPQ compactness below 0.7 |

{/* END generated: criteria */}

## Glossary

{/* BEGIN generated: glossary from website/src/components/comparison/data.json */}

- <a id="glossary-adoption" />**Adoption**: How widely a system is supported in data platforms and tools. Can you use it where your data already lives?
- <a id="glossary-aperture" />**Aperture**: How many times more cells each resolution has than the one above. A smaller aperture gives more resolutions, so more choice of cell size.
- <a id="glossary-api" />**API**: What the grid's official software can do beyond converting between coordinates and cells: moving between resolutions, finding neighbors, filling polygons with cells and compacting sets of cells.
- <a id="glossary-compactness" />**Compactness**: How close the cells are to circles, measured by the isoperimetric quotient (IPQ, 4π · area / perimeter²; 1 for a circle). See the [IPQ compactness distribution over popular geodesic DGGS](https://vgrid.gishub.vn/#ipq-compactness-distribution-over-popular-geodesic-dggs).
- <a id="glossary-continuity" />**Continuity**: Whether the space-filling curve that orders the cell IDs is continuous. A continuous curve has no large jumps between consecutive cell IDs, which algorithms such as polygon filling exploit to greatly improve performance.
- <a id="glossary-coverage" />**Coverage**: Whether the grid covers the whole globe, including the poles.
- <a id="glossary-equal-area" />**Equal-area**: Whether all cells at a resolution have the same area. With unequal cells, counts and sums per cell are biased towards the larger cells.
- <a id="glossary-hierarchy" />**Hierarchy**: How the cells at the next finer resolution (a cell's children) relate to the cell (their parent). Rolling data up to coarser cells is only exact when the children subdivide their parent.
- <a id="glossary-neighbors" />**Neighbors**: How cells touch the cells around them. Edge-only neighbors are best for convolutions and flow simulation.
- <a id="glossary-resolution" />**Resolution**: The size of the finest cells that the grid's 64-bit index can encode.
- <a id="glossary-single-topology" />**Single topology**: Whether every cell has the same number of edges.

{/* END generated: glossary */}
