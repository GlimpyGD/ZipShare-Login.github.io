# ZipShare Login

Standalone GitHub Pages frontend for the ZipShare account screen.

## Files
- `index.html` — login and account creation page
- `styles.css` — responsive ZipShare styling
- `app.js` — login, registration, guest and forgot-password navigation
- `config.js` — public Flask backend address

## Connect the existing Flask app

Edit `config.js` and set `backendUrl` to the public HTTPS address of the existing ZipShare Flask server.

The page uses the existing Flask routes:
- `POST /auth` for login and registration
- `POST /guest` for guest access
- `GET /forgot-password` for password recovery

GitHub Pages only hosts the frontend. The Flask server still handles accounts, passwords, database records and sessions. The backend must accept the form field names used by this page and be configured for the chosen hosting arrangement.

Do not put passwords, API keys, or Flask secret keys in this repository.
