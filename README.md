# Devansh Mishra | Engineering Portfolio

[![Portfolio build](https://github.com/codewithdevanshh/devansh-portfolio/actions/workflows/build.yml/badge.svg?branch=main)](https://github.com/codewithdevanshh/devansh-portfolio/actions/workflows/build.yml)

Project Engineer @ Wipro | Cloud, DevOps & Reliability Engineering

[Portfolio](https://devanshbuilds.vercel.app/en) · [Case studies](https://devanshbuilds.vercel.app/en/projects) · [Resume requests](https://devanshbuilds.vercel.app/en/resume)

[GitHub profile](https://github.com/codewithdevanshh) · [LinkedIn](https://www.linkedin.com/in/devanshhmishra/) · [Email](mailto:codewithdevanshh@gmail.com)

## Flagship projects — real-world problem solving

- [ResilienceLab](https://resilience-lab-site.vercel.app/): controlled failure experiments, recovery measurement and automated release validation for unreliable services.
- [Lunelle](https://lunelleskincare.vercel.app/): storefront, inventory consistency and secure retail administration; commercial payment and shipping acceptance are separate.
- [CrimeAlert](https://crimealert-platform.vercel.app/): fictional incident reporting, role-based assignment, case tracking and auditable workflows; [engineering showcase](https://crimealert-platform.vercel.app/engineering).

These independent project sources are private. Public demos and engineering case studies are available; isolated test results are not production uptime or hosted acceptance guarantees.

## From a commit to the browser

| Stage | What to check |
| --- | --- |
| Pull request | [Build history](https://github.com/codewithdevanshh/devansh-portfolio/actions/workflows/build.yml) shows whether Vite can produce a bundle. |
| Hosting | [Vercel routing](vercel.json) sends direct page requests to the React entry point. |
| Browser | Open a project link, switch languages and refresh the route. |

The build check and hosting configuration are independent. To inspect a project without running the site, open the [Spring Boot API](https://github.com/codewithdevanshh/spring-boot-blog-api) or [iNotebook](https://github.com/codewithdevanshh/inotebook-mern).

## Explore the site

| Route | What you’ll find |
| --- | --- |
| `/en/experience` | Professional responsibilities and technical environment |
| `/en/projects` | Project summaries, technology choices and source availability |
| `/en/skills` | Tools and areas of practice |
| `/en/education` and `/en/contact` | Education and ways to connect |

## Run locally

Use Node.js 24 and npm, matching the [build workflow](.github/workflows/build.yml).

```bash
npm ci
npm run dev
```

Open the URL printed by Vite. To check the production bundle, run `npm run build` followed by `npm run preview`.

## How it ships

- [App.jsx](src/App.jsx) contains the React Router routes, project catalogue, theme controls and translated copy. [styles.css](src/styles.css) defines the responsive layout.
- GitHub Actions installs dependencies and builds the site on pushes and pull requests targeting `main`. Run npm test after building for browser and accessibility checks. Hosting is configured separately.
- [vercel.json](vercel.json) sets browser headers, caches versioned assets and routes deep links to `index.html`. Refresh `/en/projects` directly after deployment to check the fallback.

Before publishing content changes, check mobile navigation, theme switching, language selection and each project link in a signed-out browser.
