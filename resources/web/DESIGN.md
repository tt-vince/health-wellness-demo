# Design System Document

## 1. Overview & Creative North Star

### Creative North Star: "The Organic Editorial"
This design system rejects the clinical, sterile grid in favor of a warm, high-end editorial experience. It is designed to feel like a premium wellness magazine: intentional, authoritative, and deeply rooted in the natural world. We achieve this by balancing the grounded, earthy palette of botanical life with bold, energetic bursts of vitality.

To move beyond "template" design, this system utilizes **The Asymmetric Pulse**. We break the rigid verticality of standard web layouts by using overlapping elements (e.g., product photography bleeding out of containers), intentional white space, and a high-contrast typography scale that prioritizes storytelling over simple data delivery.

---

## 2. Colors

The palette is a sophisticated blend of botanical deep greens, high-energy vitals, and sunny optimism.

- **Primary (`#334f2b`):** The "Forest Floor." Used for primary actions and grounding elements.
- **Secondary (`#b6171e`):** The "Vitality Red." Inspired by blood-orange and beets, used for high-urgency CTAs and bold announcements.
- **Tertiary (`#5d4400`):** The "Harvest Gold." Used for accentuating health benefits and soft highlights.
- **Surface (`#fbf9f4`):** The "Soft Cream." A warm, natural base that feels more premium and approachable than pure white.

### The "No-Line" Rule
Sectioning must be achieved without 1px solid borders. To separate content, designers must use background color shifts. For example, a `surface-container-low` section should sit against a `surface` background to define a boundary.

### Surface Hierarchy & Nesting
Treat the UI as physical layers of fine paper.
- **Base:** `surface`
- **Nesting:** Place a `surface-container-low` card inside a `surface-container` section to create subtle, organic depth. This "tone-on-tone" approach replaces the need for shadows.

### The "Glass & Gradient" Rule
For floating elements or overlays, use **Glassmorphism**. Apply `surface-container-lowest` at 80% opacity with a `backdrop-blur` (16px+). 
**Signature Texture:** Use a subtle linear gradient from `primary` to `primary_container` on large buttons or hero backgrounds to provide "visual soul."

---

## 3. Typography

The typography strategy pairs a modern, high-performance sans-serif with a sophisticated, clean serif to evoke "Trustworthy Science meets Natural Elegance."

- **Display & Headlines (Newsreader):** The clean serif. Use `display-lg` for heroic, brand-defining statements. It conveys authority and a heritage feel.
- **Titles & Labels (Manrope):** The modern sans-serif. Used for product names (`title-lg`) and functional labels (`label-md`). It ensures clarity and a contemporary edge.
- **Body (Manrope):** Always set `body-lg` (1rem) for readability. The generous x-height of Manrope keeps health-focused messaging approachable and clear.

---

## 4. Elevation & Depth

### The Layering Principle
Depth is achieved through **Tonal Layering** rather than structural lines. By stacking tiers—such as placing a `surface-container-highest` element onto a `surface-container-low` background—you create a natural "lift."

### Ambient Shadows
Shadows are a secondary tool and must be "Ambient."
- **Spec:** Blur: 32px-64px | Opacity: 4%-6% | Color: A tinted version of `on-surface` (never pure black).
- **Goal:** To mimic natural, diffused sunlight rather than a digital drop shadow.

### The "Ghost Border" Fallback
If a border is required for accessibility, use a **Ghost Border**: `outline-variant` at 15% opacity. Never use 100% opaque borders.

---

## 5. Components

### Buttons
- **Primary:** `primary` background with `on_primary` text. Apply the "Signature Texture" gradient.
- **Secondary:** `secondary` background for high-energy "Buy Now" moments.
- **Tertiary:** Transparent background with a `Ghost Border`.

### Cards & Lists
**Strict Rule:** No divider lines. Separate list items using vertical white space (use the Spacing Scale) or alternating subtle shifts between `surface-container-low` and `surface-container-lowest`.

### Input Fields
Soft, rounded corners (`md` scale). Background should be `surface_container_highest` to provide a clear "well" for text entry. Labels use `label-md` in `on_surface_variant`.

### Floating Product Badges
Small, circular chips using `tertiary_container` to call out "Organic," "Non-GMO," or "Best Seller." These should overlap the edge of product images to break the container grid.

---

## 6. Do's and Don'ts

### Do:
- **Do** overlap high-quality product photography across section boundaries to create a "collage" editorial feel.
- **Do** use `Newsreader` (Serif) for all health-related claims to instill a sense of clinical trust.
- **Do** maximize the use of the "Soft Cream" `background` to keep the site feeling "sunny" and "approachable."

### Don't:
- **Don't** use 1px solid black or grey borders. This instantly flattens the premium feel.
- **Don't** use standard "Material Design" blue for links; use `primary` (Forest Green) or `secondary` (Vitality Red).
- **Don't** crowd the layout. If a section feels busy, increase the padding to the next step in the spacing scale. Let the photography breathe.