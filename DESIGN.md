---
name: bhopstudio
description: A small studio's Mac apps, each a printed box standing on its own shelf of a shop unit.
colors:
  steel: "#121311"
  steel-3: "#2c2f2b"
  steel-edge: "#474c46"
  wall: "#d3d9d1"
  peg: "#e5e9e2"
  ticket: "#ffd23f"
  ink: "#121311"
  ink-2: "#434942"
  sign-ink: "#eef1ea"
  paper: "#fafbf8"
  ft-1: "#6d99f4"
  ft-2: "#4169e1"
  ft-3: "#2e4cc4"
  ft-4: "#243c9e"
  rd-1: "#5b93ff"
  rd-2: "#3b7dff"
  rd-3: "#2563eb"
  rd-4: "#1d4fd0"
  rd-g1: "#414b5e"
  rd-g2: "#2b3240"
  rd-g3: "#1c212b"
typography:
  display:
    fontFamily: "Anybody, Arial Narrow, sans-serif"
    fontSize: "clamp(2.7rem, 7.2vw, 6rem)"
    fontWeight: 820
    lineHeight: 0.94
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 122"
  headline:
    fontFamily: "Anybody, Arial Narrow, sans-serif"
    fontSize: "clamp(1.8rem, 3.2vw, 2.6rem)"
    fontWeight: 850
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 114"
  title:
    fontFamily: "Anybody, Arial Narrow, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.005em"
    fontVariation: "'wdth' 108"
  lede:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.15rem, 1.7vw, 1.4rem)"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "-0.01em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, Segoe UI, Roboto, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Anybody, Arial Narrow, sans-serif"
    fontSize: "12.5px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.08em"
    fontVariation: "'wdth' 86"
  price:
    fontFamily: "Anybody, Arial Narrow, sans-serif"
    fontSize: "48px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "'tnum', 'lnum'"
    fontVariation: "'wdth' 70"
rounded:
  carton: "2px"
  stamped: "3px"
spacing:
  post: "16px"
  gutter: "clamp(18px, 4vw, 48px)"
components:
  button-primary:
    backgroundColor: "{colors.steel}"
    textColor: "{colors.sign-ink}"
    typography: "{typography.title}"
    rounded: "{rounded.stamped}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.steel-3}"
    textColor: "{colors.ticket}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.stamped}"
    padding: "0 20px"
    height: "48px"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sign-ink}"
  header-sign:
    backgroundColor: "{colors.steel}"
    textColor: "{colors.sign-ink}"
    typography: "{typography.display}"
    padding: "20px {spacing.gutter}"
  price-ticket:
    backgroundColor: "{colors.ticket}"
    textColor: "{colors.ink}"
    typography: "{typography.price}"
    padding: "0 20px"
    height: "64px"
  leaflet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.carton}"
    padding: "clamp(32px, 4.5vw, 56px)"
---

# Design System: bhopstudio

## Overview

**Creative North Star: "The Software Shelf"**

bhopstudio is a shelving unit in a shop. A black steel header sign carries the headline across the top; below it a bay of painted hardboard holds the words and a bay of perforated pegboard stands behind the product; a steel shelf lip runs the full width with a yellow price strip in its label channel; and each app is a printed carton box standing on the shelf, which the visitor can pick up and turn over. The unit has one shelf per app, stacked under the one sign. Every colour on the page is a material in that unit or ink printed on one of its boxes. Nothing is decoration that the shop would not physically contain.

The studio owns the unit: steel black, grey-green board and ticket yellow. The apps own their boxes: each box is printed in its own app's colours, with the studio's black spine and publisher band as the only studio print on it. Density is low and object-scaled: one box at poster scale per bay, a short intro, a name, two actions. Below the shelf, a folded paper leaflet (the "read me first" card from inside the box) carries the personal note and a quote from the release notes.

The world refuses the indie developer icon grid under a gradient hero. Apps are never tiles in a grid; they are objects with depth, a spine, a back panel and a price.

**Key Characteristics:**
- Rendered materials, not flat fills: brushed steel, painted hardboard, drilled pegboard and carton board fibre are raster textures under every surface.
- One variable family (Anybody) runs from wide to condensed for every piece of lettering; the Mac system face does all reading.
- The box is a real 3D object with six faces, a travelling shrink-wrap glare, and a floor shadow that turns with it.
- Yellow belongs to the ticket, the caret and the highlighted half of the headline, and nothing else.
- Steel frames everything: the sign, the uprights, the lip, the phone plinth.

## Colors

A near-black steel and grey-green board unit with one loud yellow, and each app's own palette confined to its box.

### Primary
- **Shelf Steel** (steel): the header sign, the slotted uprights, the shelf lip, the phone plinth, the box's studio spine and publisher band, the primary button. It is always textured with brushed steel and lit by a faint top gradient; never a flat panel of colour.
- **Hover Steel** (steel-3): the primary button's hover state and the page scrollbar thumb.
- **Channel Edge** (steel-edge): the lit top edge of the steel channel under the sign and the phone rail between bays.

### Secondary
- **Ticket Yellow** (ticket): the continuous price strip along the lip, the caret in the wordmark and on every spine, the second half of the headline on the sign, the starburst sticker on the box front, hover text on steel, text selection, and the focus ring on the sign.

### Tertiary (per app, box only)
- **Floodtide Blue** (ft-1 to ft-4): Floodtide's own blue, taken from its icon. It prints the box front art, the top face, the right side, the back panel's header band and the check marks on the back.
- **Redock Blue and Graphite** (rd-1 to rd-4, rd-g1 to rd-g3): taken from Redock's icon. Graphite prints the box front and top; the front art is the icon's own drawing at poster size, a screen outline with its left half filled blue. Blue prints the right side, the back panel's header band and the check marks.
- Each box reads its print from six properties on `.box` (`--b-front`, `--b-top`, `--b-band`, `--b-side`, `--b-mark`, `--b-icon-shadow`), set per app with `.box[data-app="<id>"]`. A future app brings its own set the same way.

### Neutral
- **Grey-Green Wall** (wall): the room the unit stands in; the page background above and below the unit and behind the leaflet.
- **Painted Hardboard** (peg): the base under the panel and pegboard textures in both bays.
- **Print Ink** (ink): all text on board and paper, the line button's stroke, the footer rule, the focus ring off the sign. Same value as steel; named separately because it is ink, not metal.
- **Second Ink** (ink-2): footer text, the back panel URL, the leaflet's attribution line.
- **Sign Ink** (sign-ink): lettering on steel. Softened to 78% for the email on the sign.
- **Leaflet Paper** (paper): the leaflet and the printed back panel of each box.

### Named Rules
**The Own Colours Rule.** An app's colours print only on that app's box. The studio's own surfaces (sign, bays, lip, leaflet, footer) wear steel, board, paper and yellow and never an app's palette.

**The One Yellow Rule.** Ticket yellow marks price, the caret mark and the one highlighted phrase on the sign. It is never a background for a section, a button fill or a card.

## Typography

**Display Font:** Anybody, variable with the width axis (with Arial Narrow, sans-serif)
**Body Font:** the Mac system face (-apple-system, BlinkMacSystemFont, SF Pro Text, then Segoe UI and Roboto)

**Character:** One family doing what printed software boxes did with one family: wide heavy caps on the box front and the sign, condensed on the spine, the price and the small labels. The system face reads as the Mac itself, which is where these apps live.

### Hierarchy
- **Display** (820, clamp(2.7rem, 7.2vw, 6rem), 0.94, wdth 122): the H1 on the header sign only, balanced across lines.
- **Headline** (800 to 850, clamp(1.8rem, 3.2vw, 2.6rem), 1, wdth 114 to 116): the app's name in its bay and the leaflet's heading.
- **Box name** (850, 50px, 0.95, wdth 124 on the front; 40px vertical at wdth 120 on the spine): printed on the carton. The widest cut in the system.
- **Title** (700, 1rem, wdth 108): button labels.
- **Lede** (500, clamp(1.15rem, 1.7vw, 1.4rem), 1.45): the studio intro in the plain bay, 30ch wide.
- **Body** (400, 17px, 1.55): all reading copy; 44ch in the bay, 38ch in the leaflet.
- **Label** (650 to 800, 10.5px to 14px, uppercase, letter-spacing 0.04em to 0.1em, wdth 70 to 90): printed small matter on the box (publisher band, sources line, requirements terms, sticker) and the app name on the ticket.
- **Price** (900, 48px, 40px on phones, wdth 70, tabular lining figures): the price on the ticket only.

### Named Rules
**The Width Carries Role Rule.** Wide cuts (wdth 108 to 124) are for names and headlines; condensed cuts (wdth 70 to 90) are for prices, labels and anything squeezed into a strip. Never set a second display family.

**The Reading Face Rule.** Anything longer than a label is set in the system face. Anybody never sets a paragraph.

## Layout

The desktop unit is max 1320px: the sign, then one bay per app. Each bay is a two-column grid, columns 0.9fr and 1.1fr: the app copy on the left over a plain hardboard panel (with the studio intro above it in the first bay only); the box on the right over pegboard; the lip across both. Each bay stacks in front of the one below, so its lip casts a shadow down onto the next shelf. A slotted steel upright (post, 16px; 10px under 560px) stands at each end and one between the bays. Text in the bays is inset by post plus gutter. The box sits centred in its bay, set back 22px from the lip so it stands on the steel deck, and the yellow strip runs the whole length of the lip with the app's own label printed on it beneath its box.

Below 980px each bay stacks into one column: plain bay with the intro (first bay only), pegboard bay with the box (separated by a steel rail), the lip with its label, then a lower plain bay carrying the app's name, actions and summary. A 26px steel plinth closes the last bay. The box scales by zoom (0.86, then 0.68 under 560px) rather than being redrawn. Actions come straight after the name on phones, before the summary.

The leaflet follows the unit with a generous gap (clamp(120px, 11vw, 140px)), max 1040px, two columns with a fold down the middle; one column on phones with a dashed tear line between the halves. The footer is a single ruled line at the unit's width.

**The Scales To Many Rule.** Another app is another shelf on the same unit, with its own box and its own label on that shelf's strip. The unit grows downward one shelf at a time; a box keeps its poster scale and the page does not change shape.

## Elevation & Depth

Depth is physical. Surfaces are lit like objects in a room: steel carries a faint white top gradient, the sign and lip cast soft shadows down onto what is below, the bays sit recessed under an inset shadow at their top edge, and the box is a real 3D object in perspective with a blurred floor shadow that lifts and turns with it. Shadows are always soft and downward; light comes from above.

### Shadow Vocabulary
- **Sign cast** (`box-shadow: 0 16px 24px -14px rgb(18 19 17 / 0.55)`): the header sign over the bays. Removed on phones.
- **Lip cast** (`box-shadow: 0 26px 30px -18px rgb(18 19 17 / 0.55)`): the shelf lip onto the wall below.
- **Bay recess** (`box-shadow: inset 0 18px 22px -16px rgb(18 19 17 / 0.4)`): the top of each back panel, under the sign.
- **Stamped button** (`box-shadow: 0 1px 0 rgb(255 255 255 / 0.12) inset, 0 6px 14px -6px rgb(18 19 17 / 0.55)`): the primary button.
- **Leaflet lying down** (`box-shadow: 0 2px 3px rgb(18 19 17 / 0.12), 0 28px 44px -20px rgb(18 19 17 / 0.4)`): paper resting just off the wall.
- **Printed object** (`filter: drop-shadow(0 5px 6px rgb(18 19 17 / 0.3))`): the sticker and the icon on the box front.

### Named Rules
**The Lit From Above Rule.** Every shadow falls downward and is soft. There are no hard offset shadows, no glows and no coloured shadows except an icon's own tint on its own box.

## Shapes

Hard, fabricated edges. Carton faces, the leaflet and the focus ring round to 2px (board has a folded edge, not a curve); buttons and the screenshot on the back panel round to 3px (a stamped corner). Steel is square. The only non-rectangular silhouettes are objects the world would contain: the 32-point starburst sticker, the trapezoid deck seen from above, and the caret mark. Folds and edges are drawn with 2px inset highlights and shades rather than borders. Rules are 2px ink for structure (ticket divider, requirements head, footer) and 1px at 14% ink for table rows.

## Components

### Buttons
Stamped steel: heavy, tactile, printed in the display face.
- **Shape:** stamped corner (3px), 48px tall, 20px side padding, 10px gap to an optional 20px icon.
- **Primary:** steel fill, sign-ink text, stamped shadow. Carries the one action that leaves for the app's page.
- **Hover / Focus:** hover shifts to hover steel with yellow text and nudges the arrow 3px right; active presses down 1px. Focus is a 3px ink outline offset 3px (yellow on the sign).
- **Line:** transparent with a 2px inset ink stroke; hover fills with ink and turns sign-ink. Used for the local action (turning the box); its turn icon spins 180 degrees on hover.

### The Box (signature component)
A 360 by 474 by 92px carton in perspective (1500px). Front: the app's printed board art (a baked texture of the app's gradient on board fibre with worn corners), a steel publisher band with the wordmark and "for Mac", the icon at 172px, the name, a one-line tagline, a starburst sticker in ticket yellow, and a sources line along the foot. Back: paper, an app-coloured header band, a real screenshot, check-marked points, a requirements table, and the URL; its lower 34px stays clear because the lip covers it when turned. Spine: always studio steel with the icon, the name set vertically and a yellow caret. Board fibre prints through every face in soft-light; a shrink-wrap glare band travels across front and back as the angle changes. It settles onto the shelf on load, turns on tap, drags by pointer and snaps to its two resting angles (20 and 170 degrees).

### Price Ticket
The label printed on the lip's yellow strip under its box: app name (condensed uppercase) over the trial terms, a 2px ink divider, the price in the condensed black cut, then what the price buys. Thin ink ticks mark its ends on the continuous strip. One label per app.

### Header Sign
Textured steel across the full unit, the wordmark and a plain email link on one row, the H1 below with its second phrase in yellow, and a 7px steel channel along its lower edge.

### Leaflet
Paper folded in two, rotated -0.6 degrees, lying on the wall. Left: heading, the personal note, and a signature line in italic display after a 28px ink rule. Right: a quote written on ruled lines (a rule under every 36px line), an attribution line after the same 28px rule, and an underlined text link with an arrow.

### Navigation
There is no nav bar. The sign's wordmark and email, and the footer's app links, are the whole navigation; the footer uses underlined links offset 4px.

## Do's and Don'ts

### Do:
- **Do** give every new app its own shelf and its own printed box in its own colours, with the studio's black spine and publisher band.
- **Do** give every app one label on the yellow strip beneath its box: name, terms, price, what it buys.
- **Do** texture steel, board and carton with the raster materials in public/tex; a flat fill where a material should be reads as a mock-up.
- **Do** set every piece of lettering in Anybody, choosing the width by role, and every paragraph in the system face.
- **Do** keep light coming from above: soft downward shadows, highlights on top edges.
- **Do** honour reduced motion: the box neither settles nor transitions, and hover nudges stop.

### Don't:
- **Don't** lay apps out as an icon grid or cards under a gradient hero; the thesis refuses exactly that.
- **Don't** use a gradient as a background of its own. Gradients in this system only model light on a material (steel sheen, the deck, a printed band).
- **Don't** let an app's palette onto the studio's own surfaces (sign, bays, lip, leaflet, footer).
- **Don't** use ticket yellow as a section fill, a button fill or a card.
- **Don't** set a second display family or a system display face for headings.
- **Don't** add hard offset shadows, glows or neon; this is a lit shop, not a neobrutalist poster.
- **Don't** put small uppercase labels above headings; small uppercase lettering belongs to printed matter on the box and ticket and to attribution lines after content.
