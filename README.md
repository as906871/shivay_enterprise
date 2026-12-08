# Shivay Construction

Single-page portfolio website for a construction company, with an admin panel to manage content and read enquiries.

- **Frontend:** React 19, Tailwind CSS 3, Framer Motion, React Router (`frontend/shivay_construction`)
- **Backend:** Node.js, Express 5, PostgreSQL, JWT auth, Multer image uploads (`backend`)

## First-time setup

1. Make sure PostgreSQL is running.
2. Check `backend/.env` (copy from `backend/.env.example` if it is missing) and set `DB_PASSWORD`.
   The database `shivay_construction`, its tables and the first admin account are created automatically on first start.
3. Install dependencies:

   ```bash
   npm run install:all
   ```

## Run in development

Open two terminals in this folder:

```bash
npm run dev:api   # API on http://localhost:5000
npm run dev:web   # Website on http://localhost:3000
```

- Website: http://localhost:3000
- Admin: http://localhost:3000/admin
  Default login: `admin@shivayconstruction.com` / `Admin@123`. **Change it in Admin → Account straight away.**

## Run in production

```bash
npm run build   # builds the React app
npm start       # Express serves the API and the built site on one port
```

Then open http://localhost:5000. Before going live, set a strong `JWT_SECRET` and `CLIENT_URL` in `backend/.env`.

## Deploy on Render

The repo includes a [render.yaml](render.yaml) Blueprint that creates a PostgreSQL database and one web service
(the API also serves the built website).

1. Push this repo to GitHub.
2. In the Render dashboard: **New + → Blueprint**, connect the GitHub repo, and click **Apply**.
3. When asked, enter `ADMIN_EMAIL` and `ADMIN_PASSWORD` for the first admin account.
4. Wait for the deploy to finish, then open `https://<your-service>.onrender.com` and `/admin`.

Uploaded images are stored in PostgreSQL, so they survive redeploys (Render's free disk is wiped on every deploy).
Notes on the free plan: the service sleeps after 15 minutes without visitors (the first visit then takes ~1 minute),
and a free Render database expires after 30 days unless upgraded.

## Managing content (admin)

In **Admin → Content**, pick a section (Services, Projects, Testimonials, Team) and add items with a **title**, **description**
and **image** (upload up to 5 MB, or paste an image link). Optional fields:

| Section      | Subtitle is used for                                         |
| ------------ | ------------------------------------------------------------ |
| Services     | Short tagline                                                |
| Projects     | `Category · Location`, e.g. `Residential · Pune` (drives the filter buttons) |
| Testimonials | Client role / place                                          |
| Team         | Job title                                                    |

Until you add your own items to a section, the website shows sample content there.

**Admin → Enquiries** lists everything sent through the contact form, with search, status (New / Contacted / Closed) and delete.

## Editing company details

Phone, email, address, hours, WhatsApp link and social links live in
`frontend/shivay_construction/src/config.js`. FAQs and sample content are in `src/data/defaults.js`.

## API overview

| Method | Path                    | Auth  | Purpose                         |
| ------ | ----------------------- | ----- | ------------------------------- |
| POST   | `/api/auth/login`       | –     | Admin login, returns JWT        |
| PUT    | `/api/auth/password`    | admin | Change password                 |
| GET    | `/api/entries?section=` | –     | Public content                  |
| POST   | `/api/entries`          | admin | Create (multipart with `image`) |
| PUT    | `/api/entries/:id`      | admin | Update                          |
| DELETE | `/api/entries/:id`      | admin | Delete (also removes the image) |
| POST   | `/api/queries`          | –     | Submit enquiry (rate-limited)   |
| GET    | `/api/queries`          | admin | List enquiries                  |
| PATCH  | `/api/queries/:id`      | admin | Change status                   |
| DELETE | `/api/queries/:id`      | admin | Delete enquiry                  |
