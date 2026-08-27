# Imtiaz Dental Care Clinic

A premium static dental clinic landing page designed for a modern healthcare brand, built with HTML5, CSS3, Bootstrap 5, and vanilla JavaScript.

This project is deployed on Vercel here:

https://cloudexify-web-p3-syed-numan-shah.vercel.app

## Overview

This website is a polished, patient-focused dental clinic homepage that includes:

- Hero section with a premium modern look
- Services section
- About/clinic overview
- Doctor profile section
- Before/after smile transformation gallery
- Testimonials
- Pricing cards
- FAQ accordion
- Contact section with clinic information and embedded Google Map
- Appointment booking modal with client-side validation

The project keeps the original design and style intact while making the content easy to update through a centralized configuration file.

## Tech Stack

- HTML5
- CSS3
- Bootstrap 5
- Vanilla JavaScript
- Static hosting on Vercel

No React, no backend, no database, and no CMS are required.

## Project Structure

```text
cloudexify-web-p3/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── content.js
│   ├── script.js
│   ├── storage.js
│   └── editor.js
├── assets/
│   └── images/
│       ├── doctor.jpg
│       ├── doctor.svg
│       ├── hero.jpg
│       ├── hero.svg
│       └── gallery/
│           ├── case-1-before.jpeg
│           ├── case-1-after.jpeg
│           ├── case-2-before.jpeg
│           ├── case-2-after.jpeg
│           ├── case-3-before.jpeg
│           ├── case-3-after.jpeg
│           └── fallback-case.svg
├── editor.html
├── README.md
└── .gitignore
```

## Centralized Content System

The website content is defined in a single file:

- `js/content.js`

This file contains the content used by the public website, including:

- clinic name and branding
- doctor profile
- hero text
- services
- gallery entries
- pricing
- testimonials
- FAQ
- contact details
- Google Map embed URL
- social links

This means you do not need to hunt through hundreds of lines of HTML to update text.

## How to Customize Content

Open `js/content.js` and edit the relevant object/array.

### 1. Clinic information
Edit the `clinic` object:

```js
clinic: {
  name: 'Imtiaz Dental Care Clinic',
  tagline: 'Dental Clinic',
  phone: '+923023714441',
  email: 'beastbro935@gmail.com',
  address: 'Adda, Swat Deolai, 19070',
  city: 'Swat',
  hours: {
    weekdays: 'Saturday to Thursday: 9:00 AM to 8:00 PM',
    saturday: 'Saturday to Thursday: 9:00 AM to 8:00 PM'
  },
  mapEmbedUrl: 'https://www.google.com/maps?q=Adda%20Swat%20Deolai%2019070&z=14&output=embed'
}
```

### 2. Doctor profile
Edit the `doctor` object:

```js
doctor: {
  name: 'Dr. Imtiaz Ali',
  credentials: 'BDS · Cosmetic & Restorative Dentistry',
  description: 'Dr. Imtiaz Ali focuses on modern, minimally invasive care that balances aesthetics, comfort, and durability.',
  image: 'assets/images/doctor.jpg'
}
```

### 3. Gallery images
The gallery uses before/after pairs:

```js
gallery: [
  {
    beforeImage: 'assets/images/gallery/case-1-after.jpeg',
    afterImage: 'assets/images/gallery/case-1-before.jpeg'
  }
]
```

Important: keep the same filenames if you want to replace the images with your own local files.

### 4. Pricing
Edit the `pricing` array to change package names and prices.

```js
pricing: [
  {
    name: 'Basic',
    price: 5000,
    currency: 'PKR',
    period: '/visit'
  }
]
```

### 5. Add or edit social links
Update the `socialLinks` array inside `clinic`.

## Local Images

The website is designed to use local assets rather than remote Unsplash or CDN-based image files.

If you want to replace a company image, simply replace the file in the same location with the same filename, for example:

- `assets/images/doctor.jpg`
- `assets/images/gallery/case-1-before.jpeg`
- `assets/images/gallery/case-1-after.jpeg`

This keeps the site easy to maintain without editing HTML or JavaScript for image swaps.

## Browser-Based Editor

A simple browser editor is also included:

- `editor.html`

This editor lets you update content in the browser and save it locally in the browser storage.

You can open it directly in a browser for quick editing.

## Live Preview

The site is deployed on Vercel and can be viewed here:

https://cloudexify-web-p3-syed-numan-shah.vercel.app

## Run Locally

From the project root, run:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Notes

- The site is fully static and does not require a backend.
- The design was intentionally preserved while improving customizability.
- The system is optimized for easy content editing without touching the page layout.
- Map URLs should use a valid Google Maps embed format to render correctly in an iframe.

## License

This project is for private website use and customization.

## Contact

Clinic: Imtiaz Dental Care Clinic
Phone: +923023714441
Email: beastbro935@gmail.com
Address: Adda, Swat Deolai, 19070

