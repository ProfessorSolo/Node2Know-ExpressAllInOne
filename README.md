# Node2Know — Express All-in-One (Bare Bones)

A tiny “reference app” that integrates the Express fundamentals covered in the earlier demos.

This is meant as a **lifeline** for students during Assignment 01:
- if they get completely stuck, they can compare their structure to this
- but it’s still minimal (no templates, no DB, no framework zoo)

---

## What this repo demonstrates

### Middleware
- `morgan("dev")` request logging
- `express.urlencoded(...)` form parsing
- `express.static("public")` static assets

### Routers
- `routes/pageRouter.js` for page routes (sendFile)
- `routes/apiRouter.js` for API routes

### Data
- Reads from `data/things.json` using `fs + path` (callback-style)

### Status codes
- `400` for invalid form submissions
- `404` catch-all for unknown routes
- `500` for file read / parse failures

---

## Folder layout

```txt
.
├── app.js
├── package.json
├── data/
│   └── things.json
├── public/
│   ├── css/style.css
│   ├── js/app.js
│   └── img/logo.png
├── routes/
│   ├── apiRouter.js
│   └── pageRouter.js
└── src/pages/
    ├── about.html
    ├── contact.html
    ├── index.html
    └── things.html
```

---

## Run it

```bash
npm install
npm start
```

Open:
- `http://localhost:3000/`

API:
- `http://localhost:3000/api/things`
- `http://localhost:3000/api/things/t1`

---

## Repo

- https://github.com/ProfessorSolo/Node2Know-ExpressAllInOne.git

---

## License

**Node2Know-LEARN-1.0**
