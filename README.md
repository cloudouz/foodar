# Foodar 100

A four-page static website built to the Foodar 100 requirements checklist:
Home, About ("How it Works!"), Register, and Request, in plain HTML, CSS,
and JavaScript — no libraries, no build step.

## How to run it

It opens a normal web page in your browser (no window/GUI program).

- Easiest: unzip, open the `foodar` folder, and double-click `index.html`.
- Or serve it (nicer URLs): in a terminal inside the `foodar` folder run
  `python3 -m http.server 8000`, then visit http://localhost:8000

## Files

- `index.html` — Home: food hero image with centered text, an advertisement
  banner that appears after 5 seconds, and a centered ZIP-code checker
  (numbers only) that reports whether the ZIP is in the service area
  (try 10001, 60601, 73301, 90012, or 94110).
- `about.html` — Title "How it Works!", two headings, three paragraphs,
  all text centered; the word "register" in the first paragraph links to
  the Register page.
- `register.html` — Title "Register". A form in two sections (Details and
  Address) with Email, Password, First Name, Last Name, Address Line 1,
  Street, City, and Zip — every field `required`, Email is `type="email"`,
  Zip is `type="number"`, and inputs carry extra padding.
- `request.html` — The total calculator: Email, Restaurant, Food Style
  (Classic $5 / Premium $7 / Royal $10), Tip (10% / 15% / 20%), a live
  Total, and a Request button. Total = style price + tip, computed in
  `js/main.js`.
- `css/style.css` — one font family and palette across all pages; the
  Foodar logo in every header links back to `index.html`; header/footer
  link lists use no bullet points.
- `js/main.js` — the 5-second ad banner, the ZIP service-area checker,
  and the request total calculator.
- `images/food.jpg` — the home-page food photo.
