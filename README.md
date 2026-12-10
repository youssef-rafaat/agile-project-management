# Agile Project Management — Angular

A project and task management front end in Angular 16, built around role-based access: managers create projects and assign tasks, employees see and move their own.

**Live demo:** https://agile-project-management.vercel.app
**API:** Upskilling Egypt API (`https://upskilling-egypt.com:3003/api/v1`)

## Features

- **Auth** — login, register, forgot and reset password; JWT in an HTTP interceptor with route guards per area.
- **Role-based access control** — separate manager and employee navigation and permissions, driven by the role in the token.
- **Projects** — list, create, edit and delete with pagination and search.
- **Tasks** — list, create, edit and delete, filter by title, status and user, with a task detail dialog.
- **Dashboard** — counts of tasks by state and charts (Chart.js) for the workload.
- **Users** — manager can add, edit and remove team members.
- **UX** — Angular Material, ng-bootstrap, toast notifications, spinners, image cropping for avatars, and a responsive layout.

## Stack

| | |
|---|---|
| Framework | Angular 16 (NgModules, Angular Material 16) |
| Data | RxJS services over HTTP, JWT interceptor, guards |
| UI | Angular Material, Bootstrap 5, ng-bootstrap, Chart.js, ngx-toastr |
| Build | Angular CLI 16 |
| Deploy | Vercel (static, `dist/pms/browser`) |

## Run locally

```bash
npm install
npm start        # http://localhost:4200
npm run build
```

## Demo login

The demo API has seeded accounts; register a new one from the sign-up page if the seeded credentials are not available.

## Notes

The backend is the public Upskilling Egypt teaching API, shared with other students. Nothing secret is stored in this repository.
