# PLMUN Clone

Static HTML/CSS/JS prototype of the PLMUN portal with guest and student views.

## Structure
- index.html: Login/Register entry point.
- guest/home.html: Guest landing page.
- student/home.html: Student landing page.
- student/department/*.html: Department pages.
- assets/css: Stylesheets.
- assets/js: UI behavior and session gating.
- assets/images: Logos and photos used across pages.

## Usage
Serve the folder with XAMPP or open index.html directly in the browser. Navigate via the UI links.

## Notes
- auth-session.js handles simple role gating for guest/student routes.
- Unused assets were removed to keep the project lean.
