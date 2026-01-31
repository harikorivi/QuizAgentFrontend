# Quiz Agent Frontend

This is the frontend SPA for Quiz Agent, built with React.js. It connects to the Quiz Agent backend, provides authentication, quiz taking, and result/feedback features, and includes best practices for modern React projects.

---

## Prerequisites

- Node.js (>= 16.x recommended)
- npm (comes with Node.js) or yarn
- Access to the Quiz Agent backend REST API (Spring Boot). Ensure the backend is running and accessible.

---

## Setup & Installation

1. **Clone the repo or copy the project:**
   ```bash
   git clone <repo-url>
   cd QuizAgentFrontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   _or:_
   ```bash
   yarn install
   ```

3. **Set API URL (optional):**
   If backend is running at a non-root URL, create a `.env` file in the project root:
   ```
   REACT_APP_API_URL=http://localhost:8080
   ```
   By default, API requests go to `/api/...` relative to the frontend.

---

## Running the Application (Development Mode)

```bash
npm start
```
_or:_
```bash
yarn start
```

- This will launch the app at http://localhost:3000
- The frontend will automatically proxy API requests to the backend if you add a `"proxy": "http://localhost:8080"` in package.json (development use only).

---

## Build for Production

```bash
npm run build
```
_or:_
```bash
yarn build
```
- Compiles the app into `build/` folder, ready for deployment to any static web server.

---

## Project Structure

- `src/components/` — Main UI components (Auth, Quiz, Common)
- `src/api/` — API client utilities for talking to the backend
- `src/context/` — React Context for session/auth state
- `src/App.jsx` — SPA root; configure routing here

---

## Key Features

- **Authentication:** Secure login and registration with JWT token
- **Quiz Management:** Topic selection, quiz attempt, result and feedback workflow
- **History:** Shows past quiz attempts per user
- **Responsive:** Basic support, easily extendible to mobile layouts
- **Reusable components:** Navbar, Loader, ErrorAlert, modular architecture

---

## Notes

- Requires backend server running at `/api/`
- Configure JWT strategy and CORS on backend if hosting in prod
- For API or environment changes, see `.env` and `src/api/apiClient.js`
- Contributions and PRs welcome!

---

## License

MIT (or as specified by the repository)
