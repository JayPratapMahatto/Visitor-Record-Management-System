## Manual verification checklist

### 1. Authentication
- Login with valid and invalid credentials using `POST /api/auth/login`.
- Verify that access and refresh tokens are issued only on valid credentials.
- Confirm that protected routes (e.g. `/api/visitors`) return 401 when no token is provided.

### 2. RBAC
- Create at least two users: one with `ADMIN` role and one with `GATE_OPERATOR` role.
- Check that `GATE_OPERATOR` cannot access admin-only routes (e.g. `/api/departments`, `/api/audit-logs`).
- Check that `ADMIN` can access all protected routes.

### 3. Core visitor flows
- Create a visitor via `POST /api/visitors`.
- Create a pre-approved request for that visitor via `POST /api/preapproved-requests`.
- Approve the request and verify status transitions.
- Create a visit linked to the pre-approved request via `POST /api/visits`.
- Perform check-in and check-out using `/api/visits/:id/check-in` and `/api/visits/:id/check-out`.

### 4. Supporting modules
- Create and list visit routes, gate passes, visitor documents, and watchlist entries.
- Verify that sensitive data (documents, watchlist) is only accessible to `ADMIN`.

### 5. Audit and notification logs
- Perform actions such as login, visit creation, and status updates.
- Verify that corresponding entries appear in `/api/audit-logs` and `/api/notification-logs` (where implemented).

