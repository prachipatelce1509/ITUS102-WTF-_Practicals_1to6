# Practical 2 – Responsive CHARUSAT Department Homepage

**Aim:** Apply CSS selectors, cascading, inheritance, specificity, Flexbox, CSS Grid and media queries.

## Files
- `index.html` – semantic department homepage.
- `style.css` – external responsive stylesheet.

## Run and test
Open `index.html` in a browser. Use Chrome DevTools → Toggle device toolbar to test mobile/tablet widths. Validate CSS at https://jigsaw.w3.org/css-validator/.

## Viva / analysis answers
1. **Flexbox vs Grid:** Flexbox is one-dimensional and is ideal for a row/column such as navigation. Grid is two-dimensional and is better for rows and columns together, such as the three-card academic-program layout.
2. **Cascade, inheritance and specificity:** The cascade chooses between competing declarations using origin, importance, specificity and source order. Inheritable properties such as `font-family` pass from parent to child. A more specific selector normally wins over a less specific one; source order resolves equal-specificity rules.
3. **Media queries:** They apply styles at selected viewport widths, allowing navigation, cards and text to adapt. Without them, content may overflow, become tiny or require horizontal scrolling on phones.
4. **Debugging a distorted mobile page:** Reproduce it in DevTools device mode, inspect the overflowing element and computed styles, check fixed widths/margins and image dimensions, test the relevant media query, then adjust layout rules and retest several widths.
