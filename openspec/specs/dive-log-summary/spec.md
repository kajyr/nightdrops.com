# dive-log-summary Specification

## Purpose
Turns the exported dive logbook into a small set of trustworthy figures and series, computed when the site is built, so the site always reflects the current log without hand-edited numbers.

## Requirements

### Requirement: Computed at build time
All dive-log figures shown on the site SHALL be computed from the logbook export when the site is built; no figure SHALL be typed by hand into page content.

#### Scenario: Logbook updated
- **WHEN** a new logbook export with one more dive replaces the old one and the site is rebuilt
- **THEN** the total dive count shown on the site increases by one

### Requirement: Invalid records excluded
Dives with a maximum depth above 100 m or no site name SHALL be excluded from depth records; dives with a duration of zero SHALL be excluded from duration figures (hours underwater, longest dive). Counts (dives, sites, countries, dives per year, most-dived places) SHALL include every logged dive, and dives without a site name SHALL NOT count as a site. Each exclusion SHALL be reported in the build output and SHALL NOT fail the build.

#### Scenario: Corrupt depth record
- **WHEN** the logbook contains a dive recorded at 200 m with no site
- **THEN** it does not appear as the deepest dive, and the build log names the excluded dive by date

#### Scenario: Old dive with no recorded duration
- **WHEN** the logbook contains a dive with a valid depth and site but a duration of zero
- **THEN** it can still be the deepest dive, but it does not affect hours underwater or the longest dive

### Requirement: Totals
The summary SHALL provide: total dives, total hours underwater (summed from the exact durations in the export, then rounded to whole hours), number of distinct named sites, and number of distinct countries.

#### Scenario: Current logbook
- **WHEN** the site is built from the current export
- **THEN** the summary reads 274 dives, 205 hours underwater, 101 sites and 6 countries

### Requirement: Records
The summary SHALL provide the deepest valid dive (depth rounded to whole metres, with site and place) and the longest dive (duration in whole minutes).

#### Scenario: Deepest dive
- **WHEN** the site is built from the current export
- **THEN** the deepest dive reads 63 m at Scaletta, Villefranche-sur-Mer, and the longest reads 89 min

### Requirement: Dives per year
The summary SHALL provide a dive count for every calendar year from the first logged dive to the latest, including years with zero dives, in chronological order.

#### Scenario: Years without dives
- **WHEN** the logbook has no dives in 2011–2016
- **THEN** those years appear in the series with a count of zero and the chart shows a gap for them

### Requirement: Most-dived places
The summary SHALL provide the three places with the most dives, each with its dive count, ordered from most to fewest.

#### Scenario: Current logbook
- **WHEN** the site is built from the current export
- **THEN** the places read Argentario (40), Santo Stefano al Mare (37), Isola Gallinara (32)

### Requirement: Dive-site map
The site SHALL show a map with one marker per distinct dive-site location, excluding locations with missing or (0, 0) coordinates, and each marker SHALL have an accessible label naming the site.

#### Scenario: Map on the home page
- **WHEN** the visitor opens "logged every dive" on the home page
- **THEN** a map appears with a marker for each valid dive-site location and none at (0, 0)
