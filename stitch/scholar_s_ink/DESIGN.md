# Editorial Scholasticism: A Design System Document

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Silent Curator."** 

This system is built for the intentional observer. It eschews the frantic, grid-locked patterns of the modern web in favor of a "High-End Editorial" experience that mirrors the feeling of a bespoke literary journal or a private gallery archive. We achieve this through a "Monastic Minimalist" approach: expansive whitespace, razor-sharp serif typography, and a rejection of traditional UI crutches like borders and heavy shadows. 

The design breaks the "template" look by utilizing extreme tonal restraint and intentional asymmetry in the header, allowing the content to breathe in a single-column flow that feels curated rather than generated.

---

## 2. Colors
Our palette is a study in desaturation. It mimics the texture of fine-grain paper and the depth of India ink.

### Tonal Foundations
*   **Surface (`#f9f9f9`):** The canvas. This is the primary background, providing a warm, scholarly base.
*   **On-Surface (`#2d3435`):** Our ink. Used for body text and primary headlines to ensure maximum readability without the harshness of pure hex-black.
*   **Primary (`#5f5e5e`):** Subtle charcoal used for interactive elements and emphasis.

### The "No-Line" Rule
Designers are strictly prohibited from using 1px solid borders for sectioning or containment. Boundaries must be defined solely through:
1.  **Background Color Shifts:** Placing a `surface-container-low` section against a `surface` background.
2.  **Generous Whitespace:** Using the spacing scale to create mental groupings.
3.  **The "Ghost Border":** If a visual guide is required for accessibility, use the `outline-variant` token at **15% opacity**. Never use 100% opaque lines.

### Glass & Texture
To prevent a "flat" digital feel, floating navigation or overlay elements (like tooltips or mobile menus) must use **Glassmorphism**. Apply `surface-container-lowest` with a 20px backdrop-blur to allow the content beneath to bleed through, softening the interface and making it feel like translucent vellum.

---

## 3. Typography
Typography is the architectural backbone of this system. It balances the timeless authority of the serif with the modern efficiency of the sans-serif.

*   **The Hero (Noto Serif SC):** Used for all `display` and `headline` tiers. This font carries the "Scholarly" weight. It should be typeset with slightly tighter letter-spacing in headlines to feel like a premium printed masthead.
*   **The Workhorse (Work Sans):** Used for `body` and `label` tiers. This clean sans-serif ensures that even long-form essays remain legible and approachable.
*   **Intentional Contrast:** Headlines (`headline-lg`) should sit significantly larger than body text to create a clear editorial hierarchy, allowing readers to scan "chapters" of the blog effectively.

---

## 4. Elevation & Depth
In this design system, depth is a matter of layering paper, not casting shadows.

### The Layering Principle
Depth is achieved through "Tonal Stacking."
*   **Base:** `surface` (#f9f9f9)
*   **Nested Elements:** Place cards or content blocks using `surface-container-low` or `surface-container-lowest` (pure white) to create a soft, natural lift.

### Ambient Shadows
When an element must float (e.g., a "Back to Top" button), use an **Ambient Shadow**:
*   **Blur:** 32px to 48px.
*   **Opacity:** 4%-6%.
*   **Color:** Use a tint of `on-surface` (#2d3435) rather than gray to ensure the shadow feels like a natural lighting effect on the paper.

---

## 5. Components

### Buttons & Interaction
*   **Primary:** Rectangular (`0px` radius). Background: `primary` (#5f5e5e); Text: `on-primary`. No icons unless necessary for navigation.
*   **Secondary/Tertiary:** Text-only with a `label-md` weight. On hover, a subtle `surface-container-high` background transition should occur.
*   **Corner Radius:** All components must adhere to the **0px (Sharp)** scale. Rounded corners are strictly forbidden to maintain the architectural, scholarly aesthetic.

### Input Fields
*   **Form Factor:** A simple underline using `outline-variant` at 20% opacity.
*   **States:** Upon focus, the underline transitions to `primary` (#5f5e5e). Error states use `error` (#9f403d) for text only, never a thick red box.

### Cards & Lists
*   **No Dividers:** Lists should never be separated by lines. Use vertical spacing (minimum 32px) or a subtle shift to `surface-container-lowest` for the entire card background.
*   **Metadata:** Information like dates or tags should use `label-sm` in `on-surface-variant` to remain secondary to the content.

### Header & Navigation
*   **Asymmetric Layout:** Following the reference, the logo should sit left-aligned with the navigation menu pushed to a right-aligned cluster.
*   **Logo:** Treat the logo as a "Seal of Quality." Use high-contrast `on-surface` black.

---

## 6. Do’s and Don’ts

### Do
*   **Do** prioritize vertical rhythm. Ensure the space between a headline and its body is half the space between the body and the next headline.
*   **Do** use "Optical Centering." On a single-column layout, ensure the measure (line length) is comfortable—ideally between 60–75 characters.
*   **Do** embrace "Active Whitespace." Let entire sections of the screen remain empty to focus the eye on the text.

### Don’t
*   **Don’t** use any rounded corners. Even a 2px radius destroys the "Scholarly" precision of the system.
*   **Don’t** use standard "Drop Shadows." They feel "tech-heavy" and cheapen the editorial intent.
*   **Don’t** use bright accent colors. If you need to highlight something, use a weight change (Bold) or a background shift to `primary-container`.
*   **Don’t** use dividers or "HR" lines to separate blog posts. Use white space as the separator.