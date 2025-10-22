# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Adding authentication (local dev)

This workspace includes a simple Node/Express backend in the `server/` folder that provides minimal signup/login endpoints backed by MongoDB (Mongoose). It's intended for local development and demonstration only.

Quick start:

1. Copy `server/.env.example` to `server/.env` and update `MONGO_URI` if needed.
2. Install server dependencies:

	- Open a terminal, run:

```powershell
cd server; npm install
```

3. Start the server (in its own terminal):

```powershell
cd server; npm run dev
```

4. Start the frontend (in another terminal):

```powershell
npm install
npm run dev
```

5. Open the site at http://localhost:5173 (vite default). Use the 'Sign up' and 'Log in' links in the nav.

Notes:
- The server returns a simple user object on login/signup. For production you should add JWTs, HTTPS, input validation, rate-limiting, and stronger error handling.
- Ensure MongoDB is running locally or provide a MongoDB Atlas connection string in `server/.env`.

JWT notes:
- The server can sign JWTs for authenticated sessions using the `JWT_SECRET` environment variable. An example is in `server/.env.example`.
- On successful login/signup the frontend stores `token` in `localStorage` and `user` as a JSON string. In production prefer secure cookies with HttpOnly and SameSite flags instead of localStorage.
