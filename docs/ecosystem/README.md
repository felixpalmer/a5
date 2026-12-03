---
description: "Libraries and tools that work with A5: core libraries for TypeScript, Python, Rust, DuckDB and R; visualization with deck.gl, lonboard, kepler.gl and QGIS; conversion with raster2dggs, vector2dggs and dggs_stream; and data tools such as geoparquet.io and Portolan."
---

# Libraries & Integrations

The A5 project maintains official implementations in TypeScript, Python, and Rust using [polyglot mirroring](polyglot-mirroring.md) to ensure feature parity and consistency. The wider ecosystem includes community-contributed libraries and integrations in additional languages and platforms. Contributions are welcome!

For practical examples on how to use these tools, see the [Recipes](./recipes) section.

## Core Libraries

Libraries that implement the [A5 API](./api-reference), kept up to date by project maintainers.

- **DuckDB**: 📖 [Quickstart](../quickstart/duckdb.md) • 📦 [Extension](https://query.farm/products/extensions/a5/) • 🔗 [Source](https://github.com/Query-farm/a5)
- **Python**: 📖 [Quickstart](../quickstart/python.md) • 📦 [Package](https://pypi.org/project/pya5/) • 🔗 [Source](https://github.com/felixpalmer/a5-py)
- **R**: 📖 [Docs](https://belian-earth.github.io/a5R/) • 📦 [Package](https://cran.r-project.org/package=a5R) • 🔗 [Source](https://github.com/belian-earth/a5R)
- **Rust**: 📖 [Quickstart](../quickstart/rust.md) • 📦 [Package](https://crates.io/crates/a5) • 🔗 [Source](https://github.com/felixpalmer/a5-rs)
- **TypeScript**: 📖 [Quickstart](../quickstart/javascript.md) • 📦 [Package](https://www.npmjs.com/package/a5-js) • 🔗 [Source](https://github.com/felixpalmer/a5)

## Community Libraries

Community libraries that implement the [A5 API](./api-reference), may lag the core libraries.

- **a5go**: 🔗 [Source](https://github.com/corewood-tech/a5go)
- **PostgreSQL**: 📖 [Quickstart](../quickstart/postgresql.md) • 📦 [Extension](https://github.com/decision-labs/a5pg) • 🔗 [Source](https://github.com/decision-labs/a5pg)

## Applications

Applications that support A5 functionality.

- **GeoLibre**: 🔗 [Website](https://geolibre.app/) • 📖 [Docs](https://geolibre.app/user-guide/plugins/) • 🔗 [Source](https://github.com/opengeos/GeoLibre) *GIS whose DGGS plugins render, generate, bin and compact A5 cells.*
- **kepler.gl**: 📖 [Docs](https://github.com/keplergl/kepler.gl/blob/master/docs/user-guides/c-types-of-layers/q-a5.md) • 🌍 [App](https://kepler.gl/) • 🔗 [Source](https://github.com/keplergl/kepler.gl) *Web app for exploring large geospatial datasets, with an A5 layer.*
- **noodles.gl**: 🌍 [Website](https://noodles.gl/) • 🔗 [Source](https://github.com/joby-aviation/noodles.gl) *Node-based editor for map visuals and animations, with an A5 layer.*
- **PowerBI**: 📖 [Example](https://icon-map.com/blog/30-day-map-challenge-day-17-a-new-tool.html) • 📦 [Plugin](https://marketplace.microsoft.com/en-us/product/power-bi-visuals/tekantislimited1706613112857.iconmap_slicer) • 🔗 [Overview](https://icon-map.com/products/slicer/) *Icon Map Slicer, a Power BI visual that maps A5 cells.*
- **QGIS**: 📖 [Guide](https://vgridtools.gishub.vn/) • 📦 [Plugin](https://plugins.qgis.org/plugins/vgridtools/) • 🔗 [Source](https://github.com/opengeoshub/vgridtools) *The vgridtools plugin generates and converts A5 cells in QGIS.*
- **RustGIS**: 🌍 [Website](https://rustgis.app/) • 🌍 [Web app](https://web.rustgis.app/) • 🔗 [Source](https://github.com/opengeos/RustGIS) *GIS that generates A5 grids and aggregates points by cell.*

## Visualization

Tools for visualizing A5 cell data.

- **a5view**: 📖 [Docs](https://belian-earth.github.io/a5view/) • 🔗 [Source](https://github.com/belian-earth/a5view) *ggplot2 plots and interactive deck.gl maps of A5 cells, from R.*
- **deck.gl**: 📖 [Docs](https://deck.gl/docs/api-reference/geo-layers/a5-layer) • 🌍 [Demo app](https://deck.gl/examples/global-grids) • 🔗 [Source](https://github.com/visgl/deck.gl/blob/master/modules/geo-layers/src/a5-layer/a5-layer.ts) *A5Layer for GPU-accelerated rendering of A5 cells on the web.*
- **deck.gl-a5pyramid**: 🔗 [Source](https://github.com/belian-earth/deck.gl-a5pyramid) *Streams A5 pyramids from Parquet into deck.gl, with no tile server.*
- **lonboard**: 📖 [Docs](https://developmentseed.org/lonboard/latest/api/layers/a5-layer/) • 📦 [Package](https://pypi.org/project/lonboard/) • 🔗 [Source](https://github.com/developmentseed/lonboard/blob/main/lonboard/layer/_a5.py) *Fast maps in Jupyter notebooks, with an A5 layer.*
- **pydeck**: 📖 [Docs](https://deckgl.readthedocs.io/en/latest/gallery/a5_layer.html) • 📦 [Package](https://pypi.org/project/pydeck/) • 🔗 [Source](https://github.com/visgl/deck.gl/blob/master/bindings/pydeck/examples/a5_layer.py) *deck.gl's Python bindings, including the A5 layer.*
- **Streamlit**: 📖 [Demo](https://a5-vs-h3-app-demo.streamlit.app/) • 📦 [Package](https://pypi.org/project/streamlit-hexviz/) • 🔗 [Source](https://github.com/Robert-Ziegltrum/streamlit-hexviz) *Simple A5, H3 and S2 maps in Streamlit apps.*

## Conversion

Tools for converting raster or vector data to A5 cells.

- **a5px**: 📖 [Docs](https://belian-earth.github.io/a5px/) • 🔗 [Source](https://github.com/belian-earth/a5px) *Aggregates raster pixels into A5 cells, from R.*
- **dggs_stream**: 🔗 [Source](https://github.com/dmuldrew/dggs_stream) *Streams large rasters into A5 cell aggregates, from DuckDB, PostgreSQL, Python or the command line.*
- **pycnogrid**: 📖 [Docs](https://higgicd.github.io/pycnogrid/) • 📦 [Package](https://cran.r-project.org/package=pycnogrid) • 🔗 [Source](https://github.com/higgicd/pycnogrid) *Interpolates polygon totals onto A5 cells, from R.*
- **raster2dggs**: 📖 [Quickstart](https://github.com/manaakiwhenua/raster2dggs?tab=readme-ov-file#installation) • 📦 [Package](https://pypi.org/project/raster2dggs/) • 🔗 [Source](https://github.com/manaakiwhenua/raster2dggs) *Converts rasters to A5 cells, from the command line.*
- **vector2dggs**: 📖 [Quickstart](https://github.com/manaakiwhenua/vector2dggs?tab=readme-ov-file#installation) • 📦 [Package](https://pypi.org/project/vector2dggs/) • 🔗 [Source](https://github.com/manaakiwhenua/vector2dggs) *Converts vector data to A5 cells, from the command line.*

## Tools

General-purpose tools that build on top of A5.

- **a5pyramid**: 📖 [Docs](https://belian-earth.github.io/a5pyramid/) • 🔗 [Source](https://github.com/belian-earth/a5pyramid) *Builds level-of-detail pyramids of A5 cells as Parquet, from R.*
- **geoparquet.io**: 🔗 [Website](https://geoparquet.io/) • 📖 [Docs](https://geoparquet.io/guide/partition/#by-a5-cells) • 🔗 [Source](https://github.com/geoparquet/geoparquet-io) *Adds A5 cell columns to GeoParquet files and partitions them by cell.*
- **Portolan**: 📖 [Docs](https://cli.portolan-sdi.org/reference/configuration/#vector-conversion) • 📦 [Package](https://pypi.org/project/portolan-cli/) • 🔗 [Source](https://github.com/portolan-sdi/portolan-cli) *Manages geospatial data catalogs, can add an A5 cell column when writing GeoParquet.*
- **spml**: 📖 [Docs](https://pysal.org/spml/) • 📦 [Package](https://pypi.org/project/spml/) • 🔗 [Source](https://github.com/pysal/spml) *Spatial machine learning from PySAL, with A5 cells for cross-validation.*
- **tylertoo**: 📖 [Docs](https://geoparquet-io.github.io/tylertoo/) • 📦 [Package](https://crates.io/crates/tylertoo) • 🔗 [Source](https://github.com/geoparquet-io/tylertoo) *Converts GeoParquet to PMTiles, with A5 cell overviews.*

_Have a project you would like to share? Make an [Issue](https://github.com/felixpalmer/a5/issues)_
