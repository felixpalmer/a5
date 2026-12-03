---
description: "A5's core libraries for DuckDB, Python, R, Rust and TypeScript, and the applications, visualization libraries and tools that support A5."
---

# Libraries & Integrations

The A5 project maintains official implementations in TypeScript, Python, and Rust using [polyglot mirroring](polyglot-mirroring.md) to ensure feature parity and consistency. The wider ecosystem includes community-contributed libraries and integrations in additional languages and platforms. Contributions are welcome!

For practical examples on how to use these tools, see the [Recipes](./recipes) section.

## Core Libraries

### DuckDB
📖 [Quickstart](../quickstart/duckdb.md) • 📦 [Extension](https://query.farm/products/extensions/a5/) • 🔗 [Source](https://github.com/Query-farm/a5)

### Python
📖 [Quickstart](../quickstart/python.md) • 📦 [Package](https://pypi.org/project/pya5/) • 🔗 [Source](https://github.com/felixpalmer/a5-py)

### R
📖 [Docs](https://belian-earth.github.io/a5R/) • 📦 [Package](https://cran.r-project.org/package=a5R) • 🔗 [Source](https://github.com/belian-earth/a5R)

### Rust
📖 [Quickstart](../quickstart/rust.md) • 📦 [Package](https://crates.io/crates/a5) • 🔗 [Source](https://github.com/felixpalmer/a5-rs)

### TypeScript
📖 [Quickstart](../quickstart/javascript.md) • 📦 [Package](https://www.npmjs.com/package/a5-js) • 🔗 [Source](https://github.com/felixpalmer/a5)

## Applications

### GeoLibre
The [DGGS Plugin](https://geolibre.app/user-guide/plugins/) renders and identifies A5 cells over the current view, and [DGGS Processing](https://geolibre.app/user-guide/processing/) generates, bins and compacts A5 cells.

🔗 [Website](https://geolibre.app/) • 📖 [Docs](https://geolibre.app/user-guide/plugins/) • 🔗 [Source](https://github.com/opengeos/GeoLibre)

### kepler.gl
📖 [Docs](https://github.com/keplergl/kepler.gl/blob/master/docs/user-guides/c-types-of-layers/q-a5.md) • 🌍 [App](https://kepler.gl/) • 🔗 [Source](https://github.com/keplergl/kepler.gl)

### noodles.gl
A node-based editor for map visuals and animations, with an A5 layer operator.

🌍 [Website](https://noodles.gl/) • 🔗 [Source](https://github.com/joby-aviation/noodles.gl)

### PowerBI
📖 [Example](https://icon-map.com/blog/30-day-map-challenge-day-17-a-new-tool.html) • 📦 [Plugin](https://marketplace.microsoft.com/en-us/product/power-bi-visuals/tekantislimited1706613112857.iconmap_slicer) • 🔗 [Overview](https://icon-map.com/products/slicer/)

### QGIS
📖 [Guide](https://vgridtools.gishub.vn/) • 📦 [Plugin](https://plugins.qgis.org/plugins/vgridtools/) • 🔗 [Source](https://github.com/opengeoshub/vgridtools)

### RustGIS
A GIS written in Rust, for the desktop, the web and mobile, which generates A5 grids and aggregates points by A5 cell.

🌍 [Website](https://rustgis.app/) • 🌍 [Web app](https://web.rustgis.app/) • 🔗 [Source](https://github.com/opengeos/RustGIS)

## Visualization

### a5view (R)
Draws A5 cells in R: static plots with ggplot2 and interactive maps with deck.gl.

📖 [Docs](https://belian-earth.github.io/a5view/) • 🔗 [Source](https://github.com/belian-earth/a5view)

### d3geo-dggs
A 3D [D3 globe](https://ekerney.github.io/d3geo-dggs/) transforming countries into H3 hexagons and A5 pentagons.

🔗 [Source](https://github.com/eKerney/d3geo-dggs)

### deck.gl
📖 [Docs](https://deck.gl/docs/api-reference/geo-layers/a5-layer) • 🌍 [Demo app](https://deck.gl/examples/global-grids) • 🔗 [Source](https://github.com/visgl/deck.gl/blob/master/modules/geo-layers/src/a5-layer/a5-layer.ts)

### deck.gl-a5pyramid (JavaScript)
Streams [a5pyramid](https://github.com/belian-earth/a5pyramid) pyramids from Parquet into deck.gl, coloured on the GPU, with no tile server.

🔗 [Source](https://github.com/belian-earth/deck.gl-a5pyramid)

### lonboard
📖 [Docs](https://developmentseed.org/lonboard/latest/api/layers/a5-layer/) • 📦 [Package](https://pypi.org/project/lonboard/) • 🔗 [Source](https://github.com/developmentseed/lonboard/blob/main/lonboard/layer/_a5.py)

### pydeck
📖 [Docs](https://deckgl.readthedocs.io/en/latest/gallery/a5_layer.html) • 📦 [Package](https://pypi.org/project/pydeck/) • 🔗 [Source](https://github.com/visgl/deck.gl/blob/master/bindings/pydeck/examples/a5_layer.py)

### Streamlit
📖 [Demo](https://a5-vs-h3-app-demo.streamlit.app/) • 📦 [Package](https://pypi.org/project/streamlit-hexviz/) • 🔗 [Source](https://github.com/Robert-Ziegltrum/streamlit-hexviz)

## Tools

### a5-to-geojson (JavaScript)
Converts A5 cells to GeoJSON, and GeoJSON polygons and lines to A5 cells.

📦 [Package](https://www.npmjs.com/package/a5-to-geojson) • 🔗 [Source](https://github.com/alrico88/a5-to-geojson)

### a5go (Go)
🔗 [Source](https://github.com/corewood-tech/a5go)

### a5px (R)
Aggregates raster pixels into A5 cells, streaming GeoTIFFs and cloud-optimised GeoTIFFs, with a Rust engine.

📖 [Docs](https://belian-earth.github.io/a5px/) • 🔗 [Source](https://github.com/belian-earth/a5px)

### a5pyramid (R)
Builds level-of-detail pyramids of A5 cells as Parquet, which browsers read with HTTP range requests, with a Rust engine.

📖 [Docs](https://belian-earth.github.io/a5pyramid/) • 🔗 [Source](https://github.com/belian-earth/a5pyramid)

### Bevy (Rust)
A [Bevy](https://bevyengine.org/) plugin that places the A5 cell hierarchy under a game world.

📖 [Docs](https://docs.rs/bevy_a5) • 📦 [Package](https://crates.io/crates/bevy_a5) • 🔗 [Source](https://github.com/jonititan/bevy_a5)

### dggs_stream
Streams large rasters into A5, H3, S2 or HEALPix cell aggregates, as a DuckDB extension, a PostgreSQL extension, a Python/Polars package or a command-line tool.

🔗 [Source](https://github.com/dmuldrew/dggs_stream)

### GeoParquet
🔗 [Website](https://geoparquet.io/) • 📖 [Docs](https://geoparquet.io/guide/partition/#by-a5-cells) • 🔗 [Source](https://github.com/geoparquet/geoparquet-io)

### greenpy
An urban greenery metrics pipeline that can aggregate to A5 cells.

🔗 [Source](https://github.com/sdgresearch/greenpy)

### PostgreSQL
📖 [Quickstart](../quickstart/postgresql.md) • 📦 [Extension](https://github.com/decision-labs/a5pg) • 🔗 [Source](https://github.com/decision-labs/a5pg)

### pycnogrid
R package for pycnophylactic interpolation of polygon totals to A5 and other grid systems.

📖 [Docs](https://higgicd.github.io/pycnogrid/) • 📦 [Package](https://cran.r-project.org/package=pycnogrid) • 🔗 [Source](https://github.com/higgicd/pycnogrid)

### raster2dggs
📖 [Quickstart](https://github.com/manaakiwhenua/raster2dggs?tab=readme-ov-file#installation) • 📦 [Package](https://pypi.org/project/raster2dggs/) • 🔗 [Source](https://github.com/manaakiwhenua/raster2dggs)

### spml
Spatial machine learning from [PySAL](https://pysal.org/), with A5 cells for spatial cross-validation.

📖 [Docs](https://pysal.org/spml/) • 📦 [Package](https://pypi.org/project/spml/) • 🔗 [Source](https://github.com/pysal/spml)

### tylertoo
Converts GeoParquet to PMTiles, aggregating features into A5 cells for overview levels.

📖 [Docs](https://geoparquet-io.github.io/tylertoo/) • 📦 [Package](https://crates.io/crates/tylertoo) • 🔗 [Source](https://github.com/geoparquet-io/tylertoo)

### vector2dggs
📖 [Quickstart](https://github.com/manaakiwhenua/vector2dggs?tab=readme-ov-file#installation) • 📦 [Package](https://pypi.org/project/vector2dggs/) • 🔗 [Source](https://github.com/manaakiwhenua/vector2dggs)

### vgrid
A5 tools and utilities for [MapLibre](https://gishub.vn/pages/dggs/a5/), [pandas](https://vgridpandas.gishub.vn/notebooks/03_a5/), [QGIS](https://github.com/opengeoshub/vgridtools) and more.

🔗 [Source](https://github.com/opengeoshub)

_Have a library you would like to share? Make an [Issue](https://github.com/felixpalmer/a5/issues)_
