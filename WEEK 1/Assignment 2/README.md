# Student Profile Showcase

A simple React + Vite assignment that demonstrates reusable components, props,
state, events, controlled form inputs, and dynamic rendering.

## Run Locally

```bash
cd "WEEK 1/Assignment 2"
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production Build

```bash
npm run build
npm run preview
```

## Folder Structure

```text
Assignment 2/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Card.jsx
│   │   ├── Button.jsx
│   │   └── Form.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Components

### Header

Receives `websiteName` and `navLinks` through props. It displays the website
name and maps navigation links.

### Footer

Receives `text` through props and displays the copyright message.

### Card

Receives `name`, `course`, and `description`. `App` maps student data into
reusable Card instances.

### Button

Receives `label`, `onClick`, and `type`. The same component is reused for the
counter and form submit button.

### Form

Receives `onSubmit`. It owns controlled name and email state and passes
submitted values to `App`.

## Props and State

Props pass data from parent to child. `App` passes student details to Card,
the website name to Header, and the counter callback to Button.

State stores values that can change. `App` uses `count` and
`submittedStudent`. Form uses `name` and `email` for controlled inputs.

## Dynamic Rendering

`students.map()` creates one Card for each student. `key={student.id}` gives
React a unique identifier for each rendered card.

The submitted student section uses conditional rendering. It appears only
when `submittedStudent` has a value.

## Events

- `onClick` updates the counter.
- `onChange` updates controlled form inputs.
- `onSubmit` prevents page reload and sends form data to `App`.

## Testing Checklist

- [ ] Run `npm install` and `npm run dev`.
- [ ] Click the counter button and confirm the number increases.
- [ ] Confirm all student cards appear.
- [ ] Submit empty values and confirm browser validation works.
- [ ] Submit valid values and confirm submitted student data appears.
- [ ] Confirm the page does not reload on form submission.
- [ ] Test mobile and desktop layouts.
- [ ] Tab through navigation, button, and form controls.
- [ ] Run `npm run build`.

## Future Enhancements

- Add a real backend or form service.
- Add more student profiles.
- Add automated component tests.
