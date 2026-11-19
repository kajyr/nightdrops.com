# home-page Specification

## Purpose
The home page of nightdrops.com introduces Carlo through one sentence that expands in place, so both his work profile and his personal (diving) profile emerge from a single page in his own voice.

## Requirements

### Requirement: Opening sentence
The home page SHALL open with the heading "Hi! I am Carlo." followed by the sentence "I am a tech leader, a fullstack developer and, in my free time, a scuba diver.", in which "tech leader", "fullstack developer" and "scuba diver" are expandable phrases. No photo SHALL be shown.

#### Scenario: First visit
- **WHEN** a visitor opens the home page with JavaScript enabled
- **THEN** only the heading, the opening sentence, the closing links sentence and the read-all control are shown, and no image appears above the fold

### Requirement: Expand in place
Activating an expandable phrase SHALL insert its text inside the sentence, immediately after the phrase, so the sentence grows in place and continues after the inserted text; non-text content (screenshot, figures, chart, map) SHALL open as a block at the phrase, splitting the sentence, which then continues below it. The sentence's own punctuation SHALL adapt so it reads correctly whether a block is open or closed. This SHALL happen without navigating away or reloading; activating the phrase again SHALL remove the inserted content and anything nested inside it.

#### Scenario: Open a phrase
- **WHEN** the visitor activates "scuba diver"
- **THEN** the diving text appears right after "scuba diver", inside the opening sentence, and the page URL does not change

#### Scenario: Sentence keeps flowing
- **WHEN** the visitor activates "tech leader"
- **THEN** the leadership text appears right after "tech leader" as full sentences, and the sentence continues with "I am also a fullstack developer and, in my free time, a scuba diver." with no stray comma

#### Scenario: Close a phrase with nested content open
- **WHEN** "tech leader" and its nested "Dimensions" are open and the visitor activates "tech leader" again
- **THEN** both the leadership paragraph and the Dimensions content are hidden

### Requirement: Revealed copy
Revealed text SHALL stay close to Carlo's original wording from the previous home page, and SHALL NOT use dashes (em, en or spaced hyphens) to separate phrases; inserted text joins the sentence through full stops and short connectors ("I am also", "And, in my free time, I am").

#### Scenario: No dash separators
- **WHEN** every block is open
- **THEN** the page text contains no em dash, en dash or spaced hyphen used as a separator

### Requirement: Nested phrases
Revealed paragraphs SHALL themselves contain expandable phrases: the leadership paragraph contains "YOOX" and "Dimensions"; the diving paragraph contains "logged every dive" and "instructor trainer".

#### Scenario: Open a nested phrase
- **WHEN** the leadership paragraph is open and the visitor activates "Dimensions"
- **THEN** a Dimensions screenshot with descriptive alt text and a short description appear right after "Dimensions", and the sentence continues below them with ", a complex SaaS product where I am Head of Engineering"

### Requirement: Revealed content
Each revealed block SHALL contain: leadership — teams since 2011, YOOX, Dimensions, Head of Engineering; YOOX — stores and in-season multibrand, 2009–2016; developer — Linux/C++ to the web, link to GitHub; diving — start at 12, logbook, instructor trainer; log — the dive-log summary and map; trainer — teaching parallel and FIPSAS M1 2019 / M2 2023.

#### Scenario: Open the dive log
- **WHEN** the visitor opens "scuba diver" and then "logged every dive"
- **THEN** the dive totals, the dives-per-year chart, the most-dived places and the dive-site map are shown

#### Scenario: Open instructor trainer
- **WHEN** the visitor opens "instructor trainer"
- **THEN** the teaching paragraph and the line "2019 Istruttore M1 FIPSAS · 2023 Istruttore M2 FIPSAS" are shown

### Requirement: Read it all at once
The page SHALL offer a control labelled "or read it all at once" that opens every expandable block; once everything is open its label SHALL read "fold it back" and activating it SHALL close every block.

#### Scenario: Expand everything
- **WHEN** the visitor activates "or read it all at once"
- **THEN** every revealed block, including nested ones, is shown and the control reads "fold it back"

#### Scenario: Fold everything
- **WHEN** everything is open and the visitor activates "fold it back"
- **THEN** every revealed block is hidden and the control reads "or read it all at once"

### Requirement: Open state is visible
An expanded phrase SHALL look different from a collapsed one (an avio-soft highlight behind the phrase), and expandable phrases SHALL be visually distinct from links that navigate away.

#### Scenario: Phrase opened
- **WHEN** the visitor opens "fullstack developer"
- **THEN** that phrase shows the open-state highlight while "tech leader" and "scuba diver" do not

### Requirement: Keyboard and screen-reader access
Every expandable phrase and the read-all control SHALL be reachable with Tab, operable with Enter and Space, and SHALL expose its expanded or collapsed state and the region it controls to assistive technology.

#### Scenario: Keyboard user opens a phrase
- **WHEN** a keyboard user tabs to "tech leader" and presses Enter
- **THEN** the leadership paragraph is revealed and the phrase reports itself as expanded

### Requirement: Works without JavaScript
When JavaScript is unavailable, the page SHALL show all revealed content expanded in reading order, and SHALL hide the read-all control.

#### Scenario: JavaScript disabled
- **WHEN** the home page loads with JavaScript disabled
- **THEN** every paragraph, figure and the dive-log summary is visible and no control appears that does nothing

### Requirement: Closing links
The page SHALL end with the sentence "You can also find me on LinkedIn, GitHub and Mastodon.", each name linking to https://www.linkedin.com/in/carlopanzi, https://github.com/kajyr and https://mastodon.uno/@carlop respectively.

#### Scenario: Follow a closing link
- **WHEN** the visitor activates "GitHub" in the closing sentence
- **THEN** the browser navigates to https://github.com/kajyr

### Requirement: Readable on small screens
At viewport widths down to 320px the page SHALL display without horizontal scrolling, with the opening sentence scaling down so no word is cut off.

#### Scenario: Phone width
- **WHEN** the home page is viewed at 360px wide with everything expanded
- **THEN** no horizontal scrollbar appears and the screenshot and map fit the column width

### Requirement: Metadata preserved
The home page SHALL keep its title, meta description, canonical URL, Open Graph, Twitter card and JSON-LD Person data, with the description updated to "tech leader".

#### Scenario: Shared link preview
- **WHEN** the home page URL is shared on a social network
- **THEN** the preview shows the page title "Carlo Panzi | nightdrops.com" and the updated description
