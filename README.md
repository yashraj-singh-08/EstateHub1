# EstateHub — Real Estate Management System

[![Firebase](https://img.shields.io/badge/Backend-Firebase-orange.svg)](https://firebase.google.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![JS](https://img.shields.io/badge/Language-Vanilla%20JS-yellow)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

A comprehensive, responsive web-based platform designed to digitize and streamline property discovery, listing management, and direct communication between buyers, sellers, and renters. Built entirely using modern front-end technologies with a robust cloud backend infrastructure.

---

## Technology Stack & Tools

* **Frontend:** HTML5 (Semantic Markup), CSS3 (CSS Custom Properties for unified dark navy/gold theming), Vanilla JavaScript (ES6+ modular script execution).
* **Backend-as-a-Service (BaaS):** * **Firebase Authentication:** Secure session management and role-based account handling.
  * **Cloud Firestore:** Serverless NoSQL document database utilizing an optimized denormalized structure.
  * **Firebase Storage:** Secure binary bucket hosting for high-resolution property imagery.
  * **Firebase Hosting:** Rapid asset delivery via global Content Delivery Networks (CDN) over HTTPS.
* **External APIs:** Google Maps JavaScript API (contextual location pinning & landmarks).
* **Development Workspace:** VS Code, Live Server Extension, Git + GitHub.

---

## Key Features Implemented

The architecture segments operations across five interconnected responsive client views:

1. **Homepage (`estatehub.html`):** Context-aware search engine bar, platform operational metric counters, and category-filtered interactive listing grids.
2. **Property Listings Portal (`estatehub-listings.html`):** Advanced 7-panel filtering sidebar (budget sliders, bed count checkboxes, type select), active filter tag chips, and immediate Grid/List display layout toggles.
3. **Property Detail Hub (`estatehub-detail.html`):** Multi-photo gallery, structural technical specification grids, radial transit distance trackers for localized landmarks, and an integrated **Live Mortgage EMI Calculator** utilizing the standard formula:
   $$\text{EMI} = \frac{P \times r \times (1+r)^n}{(1+r)^n - 1}$$
4. **Role-Tailored Gateway (`estatehub-auth.html`):** Account registration flows mapping custom configurations across Buyers, Owners, and Agents, equipped with real-time password strength indicators and global route protection guards.
5. **Consolidated Dashboard (`estatehub-dashboard.html`):** Analytical telemetry tracking workspace, full CRUD listing controls (Post New, Edit, Pause, Delete), and an automated direct buyer inquiry lifecycle management inbox.

---

## Installation & Execution Steps

Follow these directives to configure and run the repository inside a local sandbox environment:

### Prerequisites
* A modern web browser supporting ES6+ (Chrome 80+, Firefox 75+, Edge 80+).
* An active internet connection (to fetch standard Firebase CDN modules and Google typography assets).

### 1. Repository Setup
Clone the repository to your local directory and ensure your file architecture respects the following structure:
```text
EstateHub/
├── estatehub.html
├── estatehub-listings.html
├── estatehub-detail.html
├── estatehub-auth.html
├── estatehub-dashboard.html
├── estatehub-firebase-guide.html
└── js/
    ├── firebase-config.js
    ├── auth.js
    └── listings.js