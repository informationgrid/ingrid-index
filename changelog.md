# Changelog

All notable changes to the schemas in this repository are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- `index-ingrid.yaml`: added `content_type` (content type of the reference) to `references[]` items.
- `index-ingrid.yaml`: added `temporal.data` (type, date, date range and interval kinds of the data's
  temporal reference).

### Changed
- `parts/core.yaml`: `ReferenceItem` is no longer closed itself; new `$defs/StrictReferences` closes
  `references[]` items for profiles without extensions (`index-opendata`, `index-ingrid-address`, `index-lvr`,
  and the address/opendata branches of `index-umweltnavi`).

### Fixed

### Removed

<!--
## [0.1.0] - 2026-07-02

### Added
- `index-dcat.yaml`: added `sensor` field to describe sensor metadata.

### Changed
- `parts/core.yaml`: renamed `identifier` to `id` for consistency.

### Fixed
- `index-lvr.yaml`: corrected `$ref` pointing to the wrong shared type.

### Removed
- `index-umweltnavi.yaml`: dropped deprecated `legacyId` field.
-->
