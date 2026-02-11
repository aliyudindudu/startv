# Software Requirements Specification (SRS)
**Project:** Star TV

## 1. Introduction
This document outlines the requirements for the Star TV landing page, a fan-made concept site for a Star Wars streaming service.

## 2. Functional Requirements
### 2.1 Hero Section
-   **FR-01:** Display a full-screen background image (Darth Maul/Sith theme).
-   **FR-02:** Display the "Star Wars" logo prominent in the top right or center.
-   **FR-03:** Provide an email input field and "Get Started" button.
-   **FR-04:** Navigation bar with links: Home, Pricing, FAQ.

### 2.2 Era Selector
-   **FR-05:** Display circular icons for each Star Wars era (e.g., High Republic, Empire, Rebellion).
-   **FR-06:** Hover effects on icons (glow/scale).

### 2.3 Content Sections
-   **FR-07:** "The High Republic" section showing book/movie covers.
-   **FR-08:** "Why Join the Galaxy?" section with feature list (Timeline, Lore, etc.).
-   **FR-09:** "Watch Across the Galaxy" section showing device icons.

### 2.4 FAQ & Footer
-   **FR-10:** Accordion list for Frequently Asked Questions.
-   **FR-11:** Footer with links (Legal, Support, Socials).

## 3. Non-Functional Requirements (NFRs)
-   **NFR-01 (Performance):** First Contentful Paint (FCP) < 1.5s on desktop.
-   **NFR-02 (Responsiveness):** Fully responsive from mobile (375px) to desktop (1920px).
-   **NFR-03 (Accessibility):** WCAG 2.1 AA compliance (proper contrast, alt tags).
-   **NFR-04 (Code Quality):** ZERO linting errors, 100% Type safety (no `any`).

## 4. Design Guidelines
-   **Colors:** Black (`#000`), Yellow (`#FFE81F`), White (`#FFF`), Red (`#FF0000`).
-   **Typography:** 'Outfit' or 'Space Grotesk' for headers; Inter for body.
-   **Aesthetics:** Dark mode, neon glows, glassmorphism.

## 5. Assumptions
-   The user will provide or approve placeholder assets.
-   No actual backend processing is required for the email form (console log only).
