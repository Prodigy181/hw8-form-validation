# Homework 8: Form with Validation & API Fetch

Merlyn Garcia · DEV 140 Web Development

A small accessible contact form with JavaScript validation, plus a live GitHub profile card loaded with `fetch()`.

## Requirements checklist
- **Accessible form, 4 fields:** Name, Email, Subject, Message. Every input has a `<label for="id">`, and the email field uses `type="email"`.
- **Empty-field validation:** the `submit` event is intercepted with `event.preventDefault()`. Empty required fields get a visible error message in the page (no `alert()`).
- **Format validation:** the email must look like `name@example.com`. The error clears automatically as soon as the user starts typing in the field.
- **Bonus, `fetch()`:** loads my public GitHub profile and shows it in the page. It uses `response.ok` and `.catch()` for errors.

## Files
- `index.html` — the page and form
- `style.css` — styles (WCAG AA contrast)
- `script.js` — validation and the API fetch
