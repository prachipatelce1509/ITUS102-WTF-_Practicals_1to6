# Practical 4 – ShopEase DOM and Events

**Aim:** Manipulate HTML using the DOM and respond to browser events.

## Run
Open `index.html` in a browser.

## Implemented requirements
- DOM selection using `getElementById`, `getElementsByClassName`, `getElementsByTagName`, `querySelector` and `querySelectorAll`.
- Modify text, classes, inline styles and content.
- Create, append, replace and remove elements.
- Click, double-click, mouseover, mouseout, keydown, keyup and change events.
- Theme switching, live product search, cart updates and feedback.

## Viva / analysis answers
1. **DOM role:** The Document Object Model represents the HTML document as a tree of objects. JavaScript can select nodes and change their content, attributes, styles and structure, allowing a page to update without a full reload.
2. **Event handling:** Inline handling places code in HTML attributes; internal handling uses a script in the HTML file; external handling uses a separate `.js` file. External event listeners (`addEventListener`) are generally best because they separate concerns, support multiple listeners and keep markup clean.
3. **Modify vs create:** Modifying changes an existing node, for example changing a heading's `textContent`. Creating uses `document.createElement()`, then `appendChild()` or another insertion method to add a new node.
4. **Event-driven programming:** Code runs in response to actions such as clicks, typing and form changes. This gives immediate feedback, such as updating a cart count or filtering products without reloading the page.
