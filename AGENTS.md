# CoderaHub Official Website

## Vision
CoderaHub is a personal, independent online initiative dedicated to developing and sharing software projects, including free and open-source software. It is a conceptual startup-style initiative, not a registered company or an established commercial business. It currently has no physical premises, legal corporate presence, or commercial activity. The website is intended to introduce the initiative honestly and showcase projects created through individual effort.

## Website concept
- Create a lightweight, responsive static website suitable for GitHub Pages, with no backend, database, paid API, third-party runtime service, or mandatory account. Prefer semantic HTML5, modern CSS (CSS3 features where useful), and JavaScript. React is the preferred UI library when an interactive component architecture adds value.
- The homepage introduces CoderaHub, explains the initiative, and presents a clear navigation header and project directory.
- Initially provide one project section: Free & Open Source Projects. Each project card should contain a representative image or logo, name, brief description, and a verified link to its GitHub repository. Only list real projects approved by the owner.
- Keep the information architecture extensible for future categories, such as commercial projects, but do not imply that any commercial activities or offerings exist now.
- Prefer readable typography, polished visual hierarchy, accessibility, mobile responsiveness, and locally hosted assets. External links may direct visitors to project repositories or relevant informational pages; the website itself must not rely on external services to function.

## Technology and interactive design
- Prefer React and a static production build that can be hosted on GitHub Pages. Bundle runtime dependencies locally; do not rely on a CDN, third-party runtime API, or remote rendering service.
- Consider React Flow for meaningful interactive node/edge diagrams or project relationship visualizations, not as a mandatory dependency for basic cards or navigation.
- Consider Three.js for tasteful, lightweight 3D or animated visuals where they genuinely improve the experience. Respect prefers-reduced-motion, provide usable static fallbacks, and avoid excessive bundle size or GPU cost.
- Keep the basic site fast and functional on mobile devices even if optional visual effects are unavailable. Do not implement these choices until the owner approves the concept.

## Current scope and approval
- This repository is initialized with this planning document only. Prepare several distinct visual design concepts for review in the Codex conversation, not a working website.
- Do not implement the website, enable GitHub Pages, deploy, or publish additional assets until the owner approves a design and explicitly requests the next phase.
- Do not modify unrelated repositories, expose private information or credentials, invent partnerships or business claims, or choose a software license without the owner’s authorization.
