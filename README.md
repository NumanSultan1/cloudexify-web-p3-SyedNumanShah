# Dental Clinic Landing Page

A static landing page prototype for a dental clinic built with HTML5, CSS3, Bootstrap 5, and vanilla JavaScript.

## Visual track selected

Clinic White

## Signature feature selected

Appointment booking modal with client-side validation and success state.

## Project structure

- `index.html`
- `css/style.css`
- `js/content.js`
- `js/script.js`
- `assets/images/`
- `assets/images/gallery/`

## How to Customize the Website

All editable website content is now centralized in `js/content.js`.

1. Change clinic information: open `js/content.js` and edit the `clinic` object.
2. Change doctor information: edit the `doctor` object in `js/content.js`.
3. Change prices: edit the `pricing` array in `js/content.js` and update the values in PKR.
4. Change services: edit the `services` array in `js/content.js`.
5. Change testimonials: edit the `testimonials` array in `js/content.js`.
6. Change FAQ: edit the `faq` array in `js/content.js`.
7. Replace the doctor image: place a new file at `assets/images/doctor.svg` or keep the same filename and update the path in `doctor.image` if needed.
8. Replace gallery images: place files in `assets/images/gallery/` and update the matching entries in `gallery`.
9. Replace the hero image: update `hero.image` in `js/content.js` to a local file such as `assets/images/hero.svg`.
10. Change social media links: edit the `socialLinks` array inside the `clinic` object.
11. Change the Google Maps location: update `clinic.mapEmbedUrl` in `js/content.js`.
12. Change PKR prices: edit the `price` value in each object inside the `pricing` array.

### Important notes

- Keep the same filenames if you only want to swap the image file.
- The website reads relative local paths, so no HTML editing is required for image updates.
- All pricing is intentionally displayed in PKR.
- The hero, doctor, and gallery images all use local relative paths.

## Local preview

Open the project in a browser or run a local static server from the project root:

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```
