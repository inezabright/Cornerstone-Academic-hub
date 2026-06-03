# Academic Website — Fix Summary

## Files Changed & Why

### Structure Fixes (Critical — app wouldn't start)

| File | Problem | Fix |
|------|---------|-----|
| `src/main.tsx` | Imported from `./app/App.tsx` and `./styles/index.css` but files were at root | Created `src/app/App.tsx`, `src/styles/index.css`, etc. in the correct paths |
| `src/routes.tsx` | Imported from `./components/Home` etc., but files were at root | Moved all components to `src/components/` |
| `vite_config.ts` | Wrong filename — Vite requires `vite.config.ts` | Renamed to `vite.config.ts` |
| `src/styles/tailwind.css` | Source glob pointed to wrong path | Updated to `../../**/*.{js,ts,jsx,tsx}` |

### Component Fixes

#### `Home.tsx`
- **Search bar was decorative** — typing and pressing the search button did nothing
- **Fix:** Added `useState` for query, live suggestion dropdown that filters the 4 sections by keyword, Enter-key support, and `useNavigate` to route to the matched section

#### `PastPapers.tsx`
- **`<form>` tag** — HTML `<form>` causes page reload on submit, which breaks React SPAs
- **Fix:** Replaced `<form>` with a `<div>`, wired the upload button to an `onClick` handler with validation
- **Upload button did nothing** — no validation or feedback
- **Fix:** Added required-field validation (subject, year format, file), inline error messages, and a success banner on valid submit
- **Year/subject browse links were dead `<a href="#">`**
- **Fix:** All links now point to the real NESA website

#### `CareerGuidance.tsx`
- **"Start Assessment →" buttons did nothing**
- **Fix:** Each button opens a modal with a description, relevant bullet points, and a real external link to a free assessment tool
- **Education Pathways & Job Profiles links were dead**
- **Fix:** All "View Programs" / "View Profiles" links now point to real Rwandan (UR, TVET, Careers portal) or international resources with `target="_blank"`

#### `PeerSupport.tsx`
- **Chat "Send" button** — clicking did nothing; messages were static mock data
- **Fix:** Send button and Enter key append the typed message to the chat with a timestamp; message input clears after send; send button disabled when empty
- **Study group selection** — clicking a group did nothing
- **Fix:** Groups are now selectable buttons that update the chat header
- **Q&A "Post Question"** — no validation, no feedback, nothing added to list
- **Fix:** Validates non-empty input, appends the new question to the top of the list with a green success banner; question counter works
- **Q&A search** — input had no handler
- **Fix:** Live-filters questions by content, subject, or author; clear (×) button added
- **Research "Read More →"** — dead
- **Fix:** Shows a short inline notice; likes button now toggles and updates the count in real-time
- **"Share Your Research"** — no form existed
- **Fix:** Toggle button reveals a form (title + subject); submits and prepends the new paper to the list with a success banner
- **Teacher "Request Feedback" / "View Profile"** — did nothing
- **Fix:** Request button toggles to a confirmed state (green "✓ Requested") with a success message; View Profile toggles an inline profile summary card

### Removed
- `App-2.tsx` — empty/unused second App component
- `globals.css` — empty file
