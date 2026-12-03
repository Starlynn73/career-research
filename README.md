# Career Fieldnotes / Derline Cosmeus

A research website comparing forward deployed engineering (FDE) and cybersecurity careers for a Business Information Systems student at NJIT.

- [Live research website](https://starlynn73.github.io/career-research/)
- [Personal portfolio](https://starlynn73.github.io/personal-portfolio/)
- [Career paths](https://starlynn73.github.io/career-research/#paths)
- [Internships](https://starlynn73.github.io/career-research/#internships)
- [Full-time benchmarks](https://starlynn73.github.io/career-research/#fulltime)
- [Side-by-side comparison](https://starlynn73.github.io/career-research/#comparison)
- [Skills and preparation](https://starlynn73.github.io/career-research/#skills)
- [Dated source log](https://starlynn73.github.io/career-research/#sources)
- [Suggest a correction](https://github.com/Starlynn73/career-research/issues/new?template=research-feedback.md)

## Scope and evidence

Reviewed December 2, 2026. Six internship examples and two full-time preparation benchmarks. The full-time hiring dates do not match a May 2028 graduation. Individual degree acceptance and eligibility remain employer decisions.

Every role includes responsibilities, required and preferred qualifications, schedule, location, published compensation, deadline information, coding expectations, an assessment and a source reference. Readable application forms are distinguished from employer-indexed descriptions. Application submissions were not tested. This is a manually maintained snapshot, not a live job feed.

## Files and maintenance

| File | Role |
| --- | --- |
| index.html | Complete static website, including all job cards and source rows |
| style.css | Responsive styles aligned with the personal portfolio |
| roles.json | Structured job research and verification notes |
| build.mjs | Regenerates role and source blocks in index.html from roles.json |
| app.js | Optional search, filters and browser-local saved roles |
| docs/archive-2026-11-12.md | Prior snapshot retained as historical research |
| .github/ISSUE_TEMPLATE/research-feedback.md | Peer feedback and source corrections |

After changing roles.json, run `node build.mjs`. The generated index.html is committed so visitors can read all research without JavaScript. There are no runtime dependencies or external data requests.

Preview locally with `python -m http.server 8000`, then open http://127.0.0.1:8000. GitHub Pages publishes the repository root.

## Privacy and accessibility

No analytics, contact form or login. Only saved role IDs are stored in the visitor's browser. Storage failures fall back to the current visit. Section links, native disclosure controls, visible keyboard focus, a skip link, readable text and responsive layouts support navigation. Browser visual review and real peer retesting have not yet been completed.

## AI and reference use

AI assisted with research discovery, summaries, code and checks. Employer facts are sourced; assessments and exercises are labeled. Rachel's research site was reviewed for broad organizational categories only. This site's copy, data organization and implementation were developed independently.

Learning exercises are proposed work, not completed projects or claims of professional skill. Older leads whose full descriptions could not be rechecked remain outside the refreshed eight-card sample.

