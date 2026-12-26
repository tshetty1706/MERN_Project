# Personal Portfolio Website

A modern, responsive personal portfolio built with HTML5, CSS3, and a small amount of JavaScript ES6+.

## Run Locally

1. Open the `personal-portfolio` folder.
2. Open `index.html` in a browser.

No package installation or build step is required.

## Project Structure

```text
personal-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── profile-placeholder.svg
│   └── icons/
│       └── favicon.svg
└── README.md
```

## Personalize

Replace the placeholder name, education, email, social links, project links, and project details in `index.html`.

The contact form is intentionally frontend-only. It validates input but does not send messages. Connect a backend or a form service before publishing a real contact form.

## Concepts Demonstrated

### HTML5

- Semantic `header`, `nav`, `main`, `section`, `article`, `aside`, `address`, and `footer`
- Logical heading hierarchy
- Accessible labels and meaningful image alt text
- Required fields, email input, and length limits
- Skip link for keyboard users

### CSS3

- CSS custom properties for colors, spacing, typography, and layout
- Flexbox for navigation, actions, profile metadata, and card links
- Grid for the hero, about area, project cards, contact area, and footer
- Mobile-first media queries at 48rem and 64rem
- Box model, positioning, borders, and rounded cards
- Hover, focus, transition, and reduced-motion states
- Responsive typography with `clamp()`

### JavaScript ES6+

- Arrow functions
- DOM queries and element selection
- Event listeners
- Template literals
- Dynamic copyright year
- Accessible mobile navigation state
- Frontend-only form status feedback

## Testing Checklist

- [ ] Open `index.html` directly in a browser.
- [ ] Check all navigation links and section anchors.
- [ ] Test the mobile menu at narrow widths.
- [ ] Resize from mobile to tablet and desktop widths.
- [ ] Submit the form with empty and invalid values.
- [ ] Submit the form with valid values and confirm it only displays frontend feedback.
- [ ] Tab through links, buttons, and form fields.
- [ ] Confirm focus indicators remain visible.
- [ ] Verify the layout with browser zoom and reduced-motion settings.
- [ ] Replace every placeholder before publishing.

## Future Enhancements

- Add real project screenshots and live demo URLs.
- Connect the contact form to a backend or form service.
- Add a downloadable resume.
- Add project filtering or a light/dark theme toggle.
- Add automated HTML, CSS, and accessibility checks.
