# Tech Blog

A simple React + Vite blog UI with JSON data, case-insensitive title search,
category filtering, responsive blog cards, and a full article view.

## Run Locally

```bash
cd "WEEK 1/Assignment 3"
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
Assignment 3/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── CategoryFilter.jsx
│   │   └── BlogCard.jsx
│   ├── data/
│   │   └── posts.json
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Components

### Header

Displays the blog name and simple navigation.

### SearchBar

Receives `searchTerm`, `onSearchChange`, and `onClear` through props. It is a
controlled input whose value comes from `App`.

### CategoryFilter

Receives categories, the selected category, and a category-change callback.
It maps the categories into filter buttons.

### BlogCard

Receives title, description, category, author, and date through props. It
does not contain hardcoded post information. Its `onOpen` callback opens the
selected post, and the card supports Enter and Space keyboard activation.

## Search and Filtering

`App` owns `searchTerm` and `selectedCategory` with `useState`.

The posts are filtered with `.filter()`:

- Search is converted to lowercase for case-insensitive title matching.
- Category filtering keeps all posts when “All” is selected.
- Search and category filters work together.

The filtered array is rendered with `.map()`. Each card uses its unique
`post.id` as the key.

## Opening Blog Posts

`App` owns `selectedPost` with `useState`. Clicking a BlogCard passes the
selected post object to `openPost`, which updates `selectedPost`.

When `selectedPost` has a value, the application conditionally displays the
full article. The article content is stored in the JSON `content` array and
rendered with `.map()`. The Back to posts button clears `selectedPost` and
returns to the filtered list.

## Conditional Rendering

When the filtered array contains posts, BlogCard components are displayed.
When the array is empty, the application displays:

```text
No blog posts found.
```

## Testing Checklist

- [ ] Run `npm install` and `npm run dev`.
- [ ] Confirm all 10 posts appear initially.
- [ ] Search by a full title.
- [ ] Search with uppercase or lowercase letters.
- [ ] Search for text that does not exist.
- [ ] Confirm “No blog posts found.” appears.
- [ ] Clear the search with the Clear button.
- [ ] Select each category and confirm relevant posts appear.
- [ ] Combine a search with a category.
- [ ] Confirm an impossible search/category combination shows no results.
- [ ] Click a blog card and confirm the full article opens.
- [ ] Confirm the article shows its title, category, author, date, and content.
- [ ] Use Enter or Space on a focused card to open it.
- [ ] Click “Back to posts” and confirm the list returns.
- [ ] Test mobile, tablet, and desktop layouts.
- [ ] Tab through search and filter controls.
- [ ] Run `npm run build`.

## Topics Covered

- Functional components
- JSX
- Props
- `useState`
- `onChange` and `onClick`
- Card keyboard activation
- `.map()` and `.filter()`
- Conditional rendering
- JSON data import
- Reusable components
- Arrow functions
- Responsive CSS Grid
