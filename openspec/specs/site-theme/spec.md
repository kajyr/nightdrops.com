# site-theme Specification

## Purpose
Defines the shared visual system of nightdrops.com — colours, themes, type and link styling — so every page looks and reads consistently and stays accessible in both light and dark settings.

## Requirements

### Requirement: Light theme by default
Every page SHALL render with the Day theme (white background `#ffffff`, ink text `#13212b`, avio/denim accent `#2f5a8a`) unless the visitor's system requests a dark colour scheme.

#### Scenario: Visitor with no colour-scheme preference
- **WHEN** a visitor whose system reports no preference or a light preference opens any page
- **THEN** the page background is `#ffffff` and body text is `#13212b`

### Requirement: Dark theme follows the system setting
Every page SHALL switch to the Night theme (background `#0b141b`, ink `#e4ecef`, avio accent `#8db4d6`) when the visitor's system reports a dark colour-scheme preference, without a reload.

#### Scenario: Visitor with a dark system preference
- **WHEN** a visitor whose system reports `prefers-color-scheme: dark` opens any page
- **THEN** the page background is `#0b141b` and body text is `#e4ecef`

#### Scenario: Preference changes while the page is open
- **WHEN** the visitor switches their system from light to dark while a page is open
- **THEN** the page switches to the Night theme without reloading

### Requirement: Text contrast
All text on every page SHALL meet WCAG 2.1 AA contrast (4.5:1, or 3:1 at 24px and above) against its background in both themes; hairlines and control borders SHALL reach at least 3:1.

#### Scenario: Muted text in the Day theme
- **WHEN** meta text (dates, figures, captions) is shown on the Day background
- **THEN** its contrast ratio is at least 4.5:1

#### Scenario: Links in the Night theme
- **WHEN** a link is shown on the Night background
- **THEN** both the link text and its underline colour have a contrast ratio of at least 4.5:1 and 3:1 respectively

### Requirement: Typefaces
Running text and headings SHALL be set in Newsreader; figures, dates and code SHALL be set in IBM Plex Mono; if the web fonts fail to load, the page SHALL remain readable in a fallback serif and monospace.

#### Scenario: Fonts unavailable
- **WHEN** the font service cannot be reached
- **THEN** text renders in a system serif and monospace with no invisible or missing text

### Requirement: Link styling
Links SHALL be shown in the ink colour with a 2px avio underline offset below the text; on hover the underline SHALL change to the lamp colour, and on keyboard focus a 2px avio outline SHALL be visible.

#### Scenario: Keyboard focus on a link
- **WHEN** a visitor moves focus to a link with the keyboard
- **THEN** a visible 2px outline in the avio colour surrounds it

### Requirement: Minimal surface
Pages SHALL use no drop shadows, gradients, decorative illustrations or emoji; separation SHALL come from space and 1px hairlines in the line colour.

#### Scenario: Reviewing any page
- **WHEN** any page is rendered in either theme
- **THEN** no element uses a box shadow, gradient background or decorative illustration
