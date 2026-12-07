A5 is a geospatial index that partitions the world into [pentagonal cells](https://a5geo.org/next/examples/teohedron). The cells are available at [31 resolution levels](https://a5geo.org/next/examples/hierarchy), from a handful covering the whole world down to less than 30mm², and every cell at a given resolution has [exactly the same area](https://a5geo.org/next/examples/area). Each cell is identified by a 64-bit integer, which is frozen from v1.0: an A5 cell ID stored today will refer to the same place in the future.

Once data is in cells, very different datasets can be joined, aggregated and compared directly: points can be counted per cell, as with the [density of holiday rentals](https://a5geo.org/next/examples/airbnb) across a city, and regions such as countries or parcels of land become [coverings](https://a5geo.org/next/docs/api-reference/coverings.md), sets of cells which support union, intersection and difference.

## Key strengths

- **Equal area, single topology**: every cell is an exactly equal-area pentagon with 5 neighbors, so aggregates are free of bias from unequal cell sizes. See [A5 vs H3](https://a5geo.org/next/docs/recipes/a5-vs-h3.md).
- **Built for big data**: cell IDs follow a continuous [space-filling curve](https://a5geo.org/next/examples/teohedral-curve) that connects cells globally with no large jumps, so polygons and coverings reduce to a small number of contiguous ID ranges. Billions of cells can be filled, combined and counted in seconds.
- **Fast & rich API**: high-level functions for [indexing](https://a5geo.org/next/docs/api-reference/indexing.md), [hierarchy](https://a5geo.org/next/docs/api-reference/hierarchy.md), [traversal](https://a5geo.org/next/docs/api-reference/traversal.md) and [coverings](https://a5geo.org/next/docs/api-reference/coverings.md), with a native Rust core.
- **Strong ecosystem**: official libraries for [TypeScript](https://a5geo.org/next/docs/quickstart/javascript.md), [Python](https://a5geo.org/next/docs/quickstart/python.md) and [Rust](https://a5geo.org/next/docs/quickstart/rust.md), with [DuckDB](https://a5geo.org/next/docs/quickstart/duckdb.md), [PostgreSQL](https://a5geo.org/next/docs/quickstart/postgresql.md), R, QGIS and deck.gl integrations. See the [Ecosystem](https://a5geo.org/next/docs/ecosystem.md).

## Where to start

- [Quickstart](https://a5geo.org/next/docs/quickstart/javascript.md): index your first cell in your language of choice
- [DuckDB playground](https://a5geo.org/next/examples/duckdb-playground): use DuckDB to experiment with A5
- [Examples](https://a5geo.org/next/examples): interactive examples showcasing the system
- [API Reference](https://a5geo.org/next/docs/api-reference.md): every function, with snippets in each language
- [What's new](https://a5geo.org/next/docs/whats-new.md): the changes in v1.0

A5 is [open source](https://github.com/felixpalmer/a5) and licensed under the [Apache 2.0 License](https://www.apache.org/licenses/LICENSE-2.0.txt).
