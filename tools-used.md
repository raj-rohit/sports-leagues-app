# AI Tools Used

## Claude Code (Anthropic)

**What it is:** An AI-powered CLI assistant for software engineering tasks.

**How it helped:**

- **Architecture planning:** Discussed component structure, state management strategy (TanStack Query for server state vs Pinia for UI state), and caching approach before writing any code.
- **Code scaffolding:** Generated the initial project structure, TypeScript interfaces, API service, composables, and Vue components based on the agreed architecture.
- **Test setup:** Configured MSW (Mock Service Worker) for API mocking and wrote component tests with Vitest and Testing Library.
- **Debugging:** Identified and fixed test failures (PrimeVue plugin registration in test environment, correct Testing Library API usage).
- **CSS & theming:** Helped set up shared SCSS variables, dark/light theme support via CSS custom properties, and responsive layout styles across components.
- **Documentation:** Assisted in writing the project README and inline code documentation.
- **Asset creation:** Helped generate images used in the project's assets.

All architectural decisions, code review, and final implementation were reviewed and validated by me.
