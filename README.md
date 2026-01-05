# Jobby App (Frontend Only)

A frontend-only Job Portal built with React and Vite, inspired by Jobby App (NxtWave/CCBP style). Dummy login, jobs list with filters, search, and job details.

## Tech Stack
- React + Vite
- React Router
- JavaScript, HTML, CSS

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Structure
- `src/pages`: Login, Jobs, JobDetails
- `src/components`: Header, FiltersSidebar, SearchBar, JobCard
- `src/data/jobs.js`: Static jobs array
- `src/styles/global.css`: Theme + layout styles

## Notes
- No backend or auth; login redirects to Jobs.
- Filters: employment type (checkbox) and salary range (radio).
- Search by title.
