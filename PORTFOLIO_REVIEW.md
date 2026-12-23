# Internship portfolio review

Implemented locally; no deployment performed.

## Content and evidence

- Opening targets software development and DevOps/cloud internships.
- Microblogging leads the selected projects, followed by E-Commerce, Revenue Lens, and C fundamentals.
- Project cards separate the problem, documented implementation, technical decisions, results/limits, and source evidence.
- Skill percentages and unsupported experience/project totals were removed.
- Replaced the non-functional message form with email, CV, GitHub, and LinkedIn links.
- Contact includes mandatory internship status, flexible start date, relocation willingness, and CV language levels.
- Course titles/dates were transcribed from the linked PDFs. AWS training is distinguished from exam certification.
- Current GitHub workflow builds/verifies Maven, builds React, and publishes two Docker images. It does not contain an EC2 deployment step, despite README/CV automation wording.
- Revenue Lens has four test functions in two modules; these were inspected, not executed. No measured impact or model performance is asserted.
- Microblogging has five backend test classes. Passing CI runs are unverified.
- E-Commerce README says payment processing and admin workflows are future work. This conflicts with CV admin wording; use the conservative repository scope until clarified.

## Pending factual confirmation

- Actual reasons for technology selection remain unconfirmed; architecture text describes implemented choices without attributing motivations.
- Author confirmed all four projects are solo work and authorized CV contribution statements. Cards now show Solo project and My contribution. Admin and automated EC2 deployment claims remain omitted because current repository evidence conflicts.
- Internship duration and remote/hybrid preferences.
- OpenAI course PDFs were found under different filenames, verified, and added with exact titles/dates. Prepared GitHub profile fixes use the actual filenames.
- Google Cloud badge issue date/status; badge title was accessible, full metadata remains unverified.
- Successful project test runs, current demo functionality, deployment evidence, user counts and measured performance.
- Current images include illustrations; replace with verified screenshots when available. Banking illustration is explicitly labelled.

## Validation

Production build and TypeScript check pass. ESLint has no errors; two existing component-export warnings remain in button.tsx and badge.tsx.

Headless Chrome checks the production build at 1440, 768, 390 and 320 px: no horizontal overflow; images and CV exist/load; keyboard skip link works; phone navigation opens, closes after selection, and scrolls clear of the fixed header; no browser runtime errors. Full-page screenshots are in artifacts/.

The environment could not reach localhost from Chrome. The layout check intercepts its local preview URL and serves dist files directly through Playwright routing. This validates rendered production assets, not deployed hosting or external service functionality.

## Verification sources

- https://github.com/B6800/Blogging/blob/main/.github/workflows/ci.yml
- https://github.com/B6800/Blogging/tree/main/streamvault-backend/src/test
- https://github.com/B6800/E-Commerce#readme
- https://github.com/B6800/revenue-lens/tree/main/tests
- https://github.com/B6800/B6800#-certifications
- Bundled CV: src/Bakwowi_Bryan_Cv.pdf
