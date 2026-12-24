# CoderaHub Official Website

## Vision
CoderaHub is a personal, independent, startup-style online initiative dedicated to creating and sharing software projects through AI-assisted development, often referred to as vibe coding, including free and open-source software. It is not a registered company or an established commercial business. It currently has no physical premises, legal corporate presence, or commercial activity. The website introduces the initiative honestly, highlighting human-directed collaboration with AI and projects created through individual effort. This vision must be clearly communicated on the homepage and in the GitHub repository description.

## Website concept
- Create a lightweight, responsive static website suitable for GitHub Pages, with no backend, database, paid API, third-party runtime service, or mandatory account.
- Keep Home and Projects separate. Home introduces CoderaHub, its vision and AI-assisted vibe coding approach, with clear top navigation to the separate Projects page. Do not place the entire project directory on Home.
- The Projects page initially contains the Free & Open Source Projects collection, organized into three distinct categories: Android Apps, ChatGPT & AI Plugins, and Windows Software. Use clearly navigable category pages or tabs, depending on the approved design.
- Every project card should contain a representative image or logo, name, brief description, and verified link to its GitHub repository. Only list real projects approved by the owner.
- Keep the information architecture extensible for future categories, such as commercial projects, but do not imply that any commercial activities or offerings exist now.
- Prefer readable typography, polished visual hierarchy, accessibility, mobile responsiveness, and locally hosted assets. External links may direct visitors to project repositories or relevant informational pages; the website itself must not rely on external services to function.

## Website Architecture
- Use semantic HTML5, modern CSS (CSS3 features where appropriate), and JavaScript as the foundation.
- Prefer React and a static production build that can be hosted on GitHub Pages. Bundle runtime dependencies locally; do not rely on a CDN, third-party runtime API, or remote rendering service.
- Consider React Flow for meaningful interactive node/edge diagrams or project relationship visualizations, not as a mandatory dependency for basic cards or navigation.
- Consider Three.js for tasteful, lightweight 3D or animated visuals where they genuinely improve the experience. Respect prefers-reduced-motion, provide usable static fallbacks, and avoid excessive bundle size or GPU cost.
- Keep the basic site fast and functional on mobile devices even if optional visual effects are unavailable. The owner approved the design and implementation on December 24, 2026. Preserve the approved three themes and separate Home and Projects pages.

## Current scope and approval
- The owner has approved implementation and publication of the static website and the eight specified public projects. Keep the website deployed from main:/docs on GitHub Pages.
- Further scope changes, additional project transfers, and publication beyond the current approved website and projects require owner authorization.
- Do not modify unrelated repositories, expose private information or credentials, invent partnerships or business claims, or choose a software license without the owner’s authorization.
