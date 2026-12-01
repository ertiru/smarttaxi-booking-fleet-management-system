# Smart Taxi – Booking & Fleet Management System

Web application for **Smart Taxi**, a taxi company in Vushtrri, Kosovo. It covers taxi booking for customers, a driver interface, and a staff dashboard for managing bookings, drivers, vehicles and payments.

Built with **HTML5 and CSS3 only**. JavaScript is used for one thing: showing and hiding the password on the Login and Register pages.

## Open the project

Open `index.html` in a browser. No build step and no dependencies are needed.

## Languages

Every public page exists in **Albanian** (project root) and **English** (`en/`). The flag menu in the navbar links each page to its translation, for example `services.html` ↔ `en/services.html`. The staff and driver interfaces are in English.

## Dark mode

- The site follows the device's light or dark setting automatically (`prefers-color-scheme`).
- The half-circle switch in every navbar flips the current page between light and dark. It is a styled checkbox: `:root:has(#theme-toggle:checked)` swaps `color-scheme`.
- All colours are tokens built with CSS `light-dark()`, so one stylesheet serves both themes. Embedded maps are inverted in dark mode, and car photos keep a light "studio" backdrop so they stay readable.
- Without JavaScript, a manual choice cannot be remembered from one page to the next. Remembering it needs a cookie set by the backend, or a few lines of JavaScript. The automatic system setting always carries across pages.

## Pages

| Role | Page | File |
| --- | --- | --- |
| Public | Home | `index.html` |
| Public | Services | `services.html` |
| Public | Apliko për punë | `apply.html` |
| Public | Merr taksi (not logged in) | `reserve.html` |
| Public | Na kontakto | `contact.html` |
| Public | Login (Customer, Driver, Staff) | `login.html` |
| Public | Register | `register.html` |
| Customer | Merr taksi (logged in, booking interface) | `customer/reserve.html` |
| Public + Customer | English versions of all the pages above | `en/…` |
| Driver | Driver dashboard | `driver/dashboard.html` |
| Staff | Dashboard | `staff/dashboard.html` |
| Staff | Bookings | `staff/bookings.html` |
| Staff | Drivers | `staff/drivers.html` |
| Staff | Vehicles | `staff/vehicles.html` |
| Staff | Payments | `staff/payments.html` |
| Staff | Settings | `staff/settings.html` |

## Folder structure

```
en/             English copies of the public and customer pages
assets/
  icons/        flag-al.svg, flag-gb.svg
  images/       logo (transparent PNG for light and dark), vehicle photos, Vushtrri map photo
css/
  base.css      design tokens, reset, typography, buttons, forms, cards, badges, modals
  site.css      public navbar, dropdowns, footer, hotline band, page headers
  home.css      hero, route map, coverage marquee, about, CSS slider, experience section
  pages.css     services (incl. fare board), contact and apply pages
  auth.css      login, register and "not logged in" screens
  reserve.css   customer booking interface
  app.css       staff dashboard and driver interface
js/
  password-toggle.js   show / hide password (the only script)
```

## Design system

| Token | Value | Use |
| --- | --- | --- |
| Ice | `#EBFCFD` | Page background |
| Sky | `#94DAFF` | Navbar links, tints |
| Signal | `#50C2FF` | Accent, hover, active page, primary buttons |
| White | `#FFFFFF` | Navbar, cards, panels |
| Night | `#111820` | Dark sections, sidebar, text |
| Blue ink | `#0A6596` / `#8FD6FF` | Text links and focus rings (light / dark theme) |

- Font: **Jost**, with fallbacks `Futura`, `Century Gothic`, `Avenir Next`, then the system sans-serif.
- Layout uses **Flexbox only**. There is no CSS Grid.
- Brand motifs taken from the car livery and logo: the left-pointing **livery chevrons** (hero, hotline band, slider) and the **triangle facets** of the logo (page headers, experience section, fare board).
- Signature elements: the giant **0800 303 30** hotline, the interactive **route map** ("Ku të çojmë sot?") and the **departure-board fare table** on Services.
- Buttons are pill shaped. Inputs use 14px corners, cards 20px, large panels 32px.
- Every interactive element has hover and `:focus-visible` states. `prefers-reduced-motion` is respected.

## How interactivity works without JavaScript

| Feature | Technique |
| --- | --- |
| Mobile menu | Hidden checkbox + `:checked` |
| Light / dark switch | Checkbox + `:root:has(:checked)` + `light-dark()` tokens |
| Route map: choose a destination | Radio buttons + `:has(:checked)` highlight the route; an animated `stroke-dashoffset` runs along it |
| Fare board flip effect | `:hover` + CSS keyframes |
| Language and profile dropdowns | Native `<details>` / `<summary>` |
| Services slider | Radio buttons + `:checked` + `transform` transition, with tabs and arrows as `<label>` |
| Login as Customer / Driver / Staff | Radio buttons + `:checked` |
| Card type selection on Register | Styled radio buttons. Shown only when an account number is entered (`:has()` + `:placeholder-shown`) |
| Booking tabs, history tabs | Radio buttons + `:checked` |
| Booking confirmation, arrival popup, modals, confirmations | `:target` |
| Driver status Available / Busy | `:has(#active-trip:target)` |
| Form validation | Native HTML attributes (`required`, `type`, `pattern`, `minlength`) and `:user-invalid` |

## Parts that require a backend

As the brief requires, these features are built as interface only. They do **not** pretend to work. In the HTML they are marked with `data-requires="..."`.

| Feature | Needs |
| --- | --- |
| Login, logout, sessions, role-based access | Backend + database (e.g. PHP + MySQL). Forms currently point to the page each role would land on. |
| Showing the logged-in navbar (name + Log Out) on every public page | Server-side rendering based on the session. Shown on `customer/reserve.html`. |
| Remembering a manually chosen theme across pages | A cookie from the backend, or JavaScript `localStorage` |
| Register, Contact, Apply, Settings forms | Backend endpoints to save data and send emails |
| "Use my location" button | Browser Geolocation API (JavaScript) (`geolocation-api`) |
| Picking pickup / destination on the map | Google Maps JavaScript API (`maps-js-api`) |
| Live driver positions, ETA, arrival popup | Realtime GPS from drivers + WebSockets or polling (`realtime-gps`) |
| Assigning drivers, accepting / declining / completing trips, status changes | Backend + database + realtime updates |
| Deleting booking history | Backend + database |

### Prototype states

Pages with states that depend on the backend have a small dark **prototype bar** in the bottom-right corner. Use it to switch between those states:

- `login.html`: jump to the Customer, Driver or Staff interface
- `customer/reserve.html`: Booking → Confirmation → Taxi arrived
- `driver/dashboard.html`: Incoming booking → Active trip → Completed / Declined

The staff dashboard shows its states through its own buttons: **Accept** opens driver assignment, and **Keep Pending** keeps the booking in the queue.

## Accessibility notes

- Semantic landmarks on every page (`header`, `nav`, `main`, `section`, `aside`, `footer`) and a "skip to content" link
- Every input has a `<label>`. Every image has `alt` text. Decorative icons use `aria-hidden`
- Keyboard: radios that drive the slider and tabs can be reached with the arrow keys, and focus rings are always visible
- Tap targets are at least 44px
- The brief sets navbar link colours to `#94DAFF` and hover to `#50C2FF`. These are kept for brand consistency, but they are below WCAG contrast on white. Everywhere else, body text and links use high-contrast colours.
