# Drake Industries website

Information-only website for Drake Industries LLC (DBA Prestige Arms Worldwide).
Plain HTML, CSS and JavaScript. No build step.

## Updating the team

1. Put the headshot in `images/team/` (square photos work best, e.g. 600 x 600).
2. Open `js/site-data.js` and add or edit a line in the `team` list:

   ```js
   { name: "Jane Doe", title: "Sales Rep", photo: "jane-doe.jpg", email: "", linkedin: "" },
   ```

Leave `photo` as `""` to show initials. Leave `email` or `linkedin` as `""` to hide them.

## Updating contact details

Edit the `contact` block in `js/site-data.js`. Anything left as `""` is hidden.

## Editing other text

Services, About, FAQ and the footer notice are in `index.html`.

## Preview locally

Open `index.html` in a browser.
