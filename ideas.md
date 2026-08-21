# Lumen — Design Brainstorm

## Three stylistic approaches

### Theme Name: Mineral Precision

**Very Brief Intro:** A calm, premium editorial product world built from warm mineral neutrals, graphite, and carefully controlled electric-blue signals. It feels engineered, tactile, and quietly human rather than overtly futuristic.

**Probability:** 0.06

### Theme Name: Night Observatory

**Very Brief Intro:** A deep, cinematic device experience with macro light studies and observatory-like space. It emphasizes wonder, rarefied materials, and high-contrast technical drama.

**Probability:** 0.03

### Theme Name: Soft Utility Archive

**Very Brief Intro:** A bright, materially honest catalog with document-inspired typography and translucent product spec layers. The direction feels considered and practical, like a modern studio archive.

**Probability:** 0.08

## Selected approach: Mineral Precision

### Design Movement

**Contemporary product editorial** informed by Swiss compositional restraint, Japanese industrial minimalism, and gallery-catalog material studies. The interface should feel more like a beautifully produced object catalogue than a conventional ecommerce template.

### Core Principles

1. **Information as material:** Text, pricing, specifications, and controls have a physical place in the composition; no generic UI chrome.
2. **Controlled contrast:** Warm white breathing room meets occasional matte-black immersive product fields; electric blue appears only to signal action.
3. **Asymmetric pacing:** Allow content to enter from edges, use offset cards and unequal columns, and leave space intentionally blank.
4. **Quiet precision:** Use fine dividers, compact metadata, and strong type hierarchy rather than excessive decoration.

### Color Philosophy

Warm limestone white (`#f5f3ef`) creates an inviting, long-form reading surface that does not feel clinical. Graphite (`#171716`) establishes the product’s physical gravity. A deep navy-black (`#101827`) is reserved for moments of immersion. Lumen blue (`#2563ff`) is the ownable kinetic signal—used sparingly for links, decisions, and progress. A pale mineral green (`#dce9e1`) brings occasional human warmth to service and sustainability moments.

### Layout Paradigm

The site follows an **editorial procession**, not a centered marketing stack. The homepage alternates between full-bleed product fields, wide-margin essay blocks, and staggered product cards. Content aligns to a 12-column invisible field but deliberately breaks its edges at key moments. Desktop layouts prioritize two unequal columns; mobile collapses the story into deliberate vertical chapters rather than miniaturizing desktop grids.

### Signature Elements

1. **Lumen aperture:** a paired-circle optical mark repeated as a light/halo motif in high-value moments.
2. **Spec ribbons:** fine, all-caps metadata lines that visually bind product details across cards and pages.
3. **Material swatches:** miniature metallic, mineral, or color surfaces used as tactile selection and navigation cues.

### Interaction Philosophy

Interaction should convey **calm control**. Controls visibly acknowledge selection, product cards lift subtly instead of bouncing, and navigational surfaces open from their origin. The bag, search, and menu are real tasks—not ornamental click targets—and each returns the user to a clear next choice.

### Animation

Use only opacity and transform transitions with a strong ease-out (`cubic-bezier(0.23, 1, 0.32, 1)`). Standard transitions should land within 160–260 ms; drawers may use up to 360 ms. Hero copy can rise 12 px while fading in, with a 50 ms staged cadence. Product images may subtly drift 1–2% on card hover. All nonessential animation must turn off under `prefers-reduced-motion`.

### Typography System

**Manrope** serves as the geometric yet human body and UI sans, while **DM Mono** creates an engineering-document voice for small labels, prices, specifications, and controls. Headlines use Manrope at heavyweight sizes with tight tracking, never a proprietary Apple font. The hierarchy uses emphatic 56–96 px desktop product headlines, 30–48 px section headlines, 16–20 px body copy, and 10–12 px mono metadata.

### Brand Essence

**Lumen makes lucid, long-lasting personal technology for people who want fewer, better objects.**

Personality: **considered, lucid, exacting.**

### Brand Voice

Headlines are confident, declarative, and sensory; CTAs describe a specific next action; microcopy is short and candid. Avoid generic selling language, hype, and artificial urgency.

Example lines:

- “A clearer way to carry the day.”
- “Choose a finish. Keep it for years.”

### Wordmark & Logo

The wordmark is a custom-looking uppercase **LUMEN** lockup with wide tracking, paired with an aperture mark of two offset circles that suggests focus and light without resembling a known technology logo. The mark appears large enough to read as a true graphic asset in the header, the favicon, and feature surfaces.

### Signature Brand Color

**Lumen Blue — `#2563FF`**. This saturated, cool blue is used only for active choices, progress, and important action paths so that it remains unmistakably Lumen.

## Style Decisions

- Lumen Blue is reserved for primary actions, active states, progress, and concise one-word emphasis. Full blue fields only appear at a singular, decisive action moment.
- The aperture motif is always expressed as a paired offset optical mark, appearing on quiet catalog surfaces as well as key product moments.
- Product and support content uses specific object/task information in place of generic feature explanations.

### Redesign decision

The homepage will no longer present the collection as a long catalogue of mixed-height cards. It will use a short procession of immersive product chapters: a focused hero, one decisive Arc One feature field, two broad material-led product panels, and a compact care/collection exit. At preview-panel widths, these chapters stack as clear full-width moments with headline-first hierarchy and no pinched multi-column cards.
