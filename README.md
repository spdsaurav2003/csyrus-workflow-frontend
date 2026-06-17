# Workflow Approval Management System (Frontend)

The frontend client SPA for the Workflow Approval Management System, built with **React**, **Vite**, **React Router**, and **Axios**.

---

## 1. Project Features
*   **Modular Architecture**: Functional components with strict separation of DOM JSX and service API logic.
*   **Axios Interceptors**: Transparent JWT attaching to outgoing headers and automatic session recovery cleanup upon receiving `401 Unauthorized` responses.
*   **Role Routing Security**: Enforces path restrictions via layout router components (`ProtectedRoute` and `RoleRoute`).
*   **Clean and Minimalist UI**: Functional styling for priority and status fields, overlay modals for request creation/review processing.
*   **Vitest Test Suite**: 14 mock unit/integration tests running under jsdom.

---

## 2. Directory Layout
```
frontend/src/
├── api/          # Axios client, interceptors, requestsApi and reviewerApi
├── components/   # Navbar, RequestCard, RequestFormModal, ReviewActionModal
├── context/      # AuthContext state hooks
├── pages/        # Login, OAuthCallback, RequesterDashboard, ReviewerDashboard
├── routes/       # ProtectedRoute and RoleRoute wrappers
├── tests/        # setup.js and Vitest test suites
├── App.jsx       # App route structures
└── main.jsx      # Entrypoint mounting DOM
```

---

## 3. Environment Configurations

Create a `.env` file inside the `frontend/` directory:
```env
# URL pointing to the backend FastAPI port
VITE_API_URL=http://localhost:8000/api/v1
```

---

## 4. Local Setup & Execution

### Prerequisites
*   Node.js v18+
*   npm

### 4.1 Install Dependencies
Run from the `frontend/` directory:
```bash
npm install
```

### 4.2 Start Development Server
```bash
npm run dev
```
The application will start at `http://localhost:5173`.

### 4.3 Running the Tests
To execute the unit and mock testing suites:
```bash
npm run test
```
Vitest will run the 14 tests in the jsdom environment and output statistics.
