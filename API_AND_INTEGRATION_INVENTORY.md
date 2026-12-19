# API and Integration Inventory

**Project:** Cognitive Sanctuary  
**Framework:** Next.js 16 App Router, React 19, TypeScript  
**Assessment scope:** Source files in `src/`, project configuration, and package dependencies  
**Assessment date:** 2026-12-19

## 1. Executive Summary

The repository does **not currently contain a backend API**, REST API, GraphQL API, server action API, database integration, or external third-party API client.

The application is an interactive frontend demonstration:

- Content is loaded from static TypeScript modules.
- Exam and date selections are stored in browser storage.
- Login and signup flows are simulated in the browser.
- Admin and student actions are mostly in-memory React state.
- Mock-test and dashboard results are demo values.
- No repository code makes an outbound HTTP request.

Accordingly, there are no live API endpoints to call, no API authentication protocol, no network request/response schemas, and no API service-layer implementation in the current codebase.

## 2. API and Backend Status

| Area | Current status | Evidence |
|---|---|---|
| HTTP API routes | None found | No `route.ts`, `route.tsx`, `route.js`, or `route.jsx` files |
| Server Actions | None found | No `use server` declarations or action handlers |
| REST client usage | None found | No `fetch`, Axios, or `XMLHttpRequest` usage |
| GraphQL usage | None found | No GraphQL client or schema |
| Database | None found | No database package or connection module |
| External APIs | None found | No API keys or outbound API SDK usage |
| Environment variables | None found | No `process.env` or public environment configuration |
| Authentication backend | None found | Login decisions are hardcoded in React components |

The only `http://` reference in the repository documentation is the normal local Next.js development URL.

## 3. HTTP Endpoints and Webhooks

### 3.1 Implemented API endpoints

**None.**

There is no `/api/*` route and no method export such as `GET`, `POST`, `PUT`, `PATCH`, or `DELETE`.

### 3.2 Implemented webhooks

**None.**

No webhook handlers or signature verification mechanisms are present.

### 3.3 Third-party APIs

**None.**

No payment, authentication, AI, exam-provider, email, analytics, CMS, or storage APIs are configured.

## 4. Browser Storage Interfaces

Browser storage is the closest equivalent to application state persistence in this project. It is local to the user's browser and is not a backend API.

### 4.1 Selected exam

**Purpose:** Stores and restores the exam selected by the student.

**Storage key:** `cognitive-sanctuary-exam`

**Allowed values:** `IELTS`, `PTE`, `TOEFL`, `GRE`

**Implementation:** `src/context/exam-context.tsx`

| Operation | Behavior |
|---|---|
| Read | Loads the selected exam on provider initialization |
| Create/update | Writes an exam ID whenever the user changes the selection |
| Delete | Removes the key when the exam is cleared |
| Failure behavior | Browser storage exceptions are silently ignored |

**Consumers include:** Dashboard views, practice questions, pricing adjustments, exam selection, and module pages.

### 4.2 Exam date

**Purpose:** Stores the student's chosen exam date and enables a countdown.

**Storage key:** `cognitive-sanctuary-exam-date`

**Stored value:** A date string in `YYYY-MM-DD` format.

**Implementation:** `src/components/dashboard/ExamDatePicker.tsx`

| Operation | Behavior |
|---|---|
| Read | Loads the saved date when the card mounts |
| Create/update | Saves the selected date |
| Delete | Clears the current date |
| Derived behavior | Calculates remaining or elapsed days locally |

### 4.3 Admin authentication flag

**Purpose:** Simulates admin authorization for client-side route protection.

**Storage key:** `admin-auth`

**Stored value:** String `"true"` after a successful demo login

**Implementation:** `src/app/login/page.tsx`, `src/app/admin/login/page.tsx`, and `src/app/admin/layout.tsx`

| Operation | Behavior |
|---|---|
| Create | Sets the flag after matching hardcoded demo credentials |
| Read | Admin layout checks whether the flag equals `"true"` |
| Delete | Removed during logout |
| Security limitation | This is only a browser-side flag and provides no real access control |

## 5. Demo Authentication Interfaces

The project has login and signup screens, but they do not call a backend authentication provider or account service.

### 5.1 Login

**Implementation:** `src/app/login/page.tsx`

**Inputs:** Email and password

**Behavior:**

- Validates an email and password against hardcoded demo credentials.
- Redirects regular users to `/exams`.
- Redirects matching admin credentials to `/admin`.
- Sets `admin-auth=true` in `sessionStorage` for the admin session.
- Displays an in-page error for invalid credentials.

**No backend behavior:**

- No user lookup
- No password hashing or secure comparison
- No session token or cookie
- No refresh or logout token
- No account locking or rate limiting

### 5.2 Admin login

**Implementation:** `src/app/admin/login/page.tsx`

**Inputs:** Email and password

**Behavior:**

- Compares entered values with hardcoded admin values after a 400 ms simulated delay.
- Sets `admin-auth=true` in `sessionStorage`.
- Redirects to `/admin`.

**Security note:** Credentials are stored in client-side source code and must not be treated as secrets or production authentication.

### 5.3 Signup

**Implementation:** `src/app/signup/page.tsx`

**Inputs:** Name, email, and password

**Behavior:**

- Requires name, email, and password fields in the form.
- Enforces a minimum password length of eight characters in the browser.
- Redirects successfully submitted forms to `/exams`.

**No account is created.** The form does not persist the entered values or communicate with a server.

## 6. Static Data Interfaces

Static TypeScript exports act as the project's current "data source."

**Primary implementation:** `src/lib/data.ts`

| Export | Purpose |
|---|---|
| `EXAMS` | Exam metadata, including ID, title, and description |
| `EXAM_MODULES` | Skills and module copy for each exam |
| `PRICING_PLANS` | Demo subscription plans and feature lists |
| `examPriceAdjust` | Locally adjusts displayed pricing by selected exam |
| `PRACTICE_SECTIONS` | Reading, Writing, Listening, and Speaking section names |
| `PRACTICE_QUESTIONS_BY_EXAM` | Exam-specific practice question banks |
| `practiceQuestionsForExam` | Returns the question bank for the selected exam |
| `MOCK_QUESTIONS` | Static list for the 45-minute mock-test demonstration |
| `DASHBOARD_PROGRESS` | Static dashboard progress values |
| `MOCK_RESULTS` | Static mock-test result values |

These exports are synchronous, local data interfaces. They do not use HTTP, pagination, caching, database queries, or server validation.

**Dashboard-specific data:** `src/lib/dashboard-by-exam.ts`

| Export | Purpose |
|---|---|
| `DASHBOARD_BY_EXAM` | Exam-specific score, section, countdown, schedule, and recent-work copy |
| `dashboardContentForExam` | Returns dashboard content for a selected exam or `null` |

**Class-session data:** `src/lib/class-sessions.ts`

This module supplies static class-session records and helpers for the classes page. It does not contact a network service.

**Exam matching:** `src/lib/exam-matcher.ts`

This module contains recommendation logic for matching quiz answers to one of the four exam types. It runs entirely in the browser.

## 7. Application Page Routes

The following App Router pages are navigation destinations, not backend APIs.

| Route | Purpose |
|---|---|
| `/` | Marketing landing page |
| `/pricing` | Subscription and pricing information |
| `/exams` | Exam selection and recommendation entry point |
| `/exams/[examId]/modules` | Exam-specific module listing |
| `/login` | Demo student/admin login |
| `/signup` | Demo account creation form |
| `/dashboard` | Student dashboard |
| `/dashboard/classes` | Class schedule and class-session interface |
| `/dashboard/practice` | Exam-specific practice questions |
| `/dashboard/mock-test` | Timed demo mock test |
| `/dashboard/results` | Static mock-test result display |
| `/dashboard/profile` | Profile placeholder |
| `/admin/login` | Separate demo admin login |
| `/admin` | Admin overview |
| `/admin/analytics` | Static financial and analytics view |
| `/admin/users` | Student directory view |
| `/admin/exams` | Exam administration view |
| `/admin/[examId]` | Exam-specific management interface |

Dynamic route parameters:

- `[examId]` supports `IELTS`, `PTE`, `TOEFL`, and `GRE`.
- Invalid public exam IDs cause `notFound()` in the module route.
- Invalid admin exam IDs are rejected by the management page.

## 8. In-Memory Operations

Several interfaces expose operations that appear like APIs but are only React state mutations.

### 8.1 Practice

**Implementation:** `src/app/dashboard/practice/page.tsx`

| Operation | Implementation |
|---|---|
| Select exam | Updates `ExamContext` |
| Select section | Updates React state |
| Start test | Sets `started=true` |
| Record answer | Stores answer index in component state |
| Filter questions | Filters the static question bank by section |

Answers are lost when the page is refreshed or component state is reset.

### 8.2 Mock test

**Implementation:** `src/app/dashboard/mock-test/page.tsx`

| Operation | Implementation |
|---|---|
| Start timer | Initializes a local 45-minute countdown |
| Record choice | Updates an in-memory answer map |
| Navigate questions | Updates the current question index |
| Submit | Navigates to `/dashboard/results` |

The submission does not calculate or send results. The results page always displays static demo values.

### 8.3 Admin lesson management

**Implementation:** `src/components/admin/ExamManager.tsx`

| Operation | Implementation |
|---|---|
| Add lesson | Appends to in-memory exam/module/tab state |
| Edit lesson | Replaces an in-memory lesson object |
| Delete lesson | Removes an object from in-memory state |
| Reorder lesson | Uses drag-and-drop to reorder an array |
| Upload video | Creates a local object URL for browser preview |

No lesson or content change is persisted to a server or database.

## 9. Package and Integration Dependencies

The manifest contains no backend or API integration library:

- No database ORM or driver
- No authentication SDK
- No payment SDK
- No GraphQL or REST client
- No API gateway or queue library
- No cloud storage SDK

Current framework and UI dependencies include Next.js, React, Tailwind CSS, ESLint, and `@dnd-kit` for drag-and-drop functionality.

## 10. Security and Production Readiness Findings

1. **No real authentication backend:** Login is a client-side credential comparison.
2. **Hardcoded credentials:** Admin and demo credential constants exist in browser bundles.
3. **Browser-only authorization:** `sessionStorage` can be modified by a user.
4. **No server-side authorization:** Admin routes and actions have no server enforcement.
5. **No data persistence:** Practice answers, mock submissions, lessons, and signups are not stored durably.
6. **No API validation:** There are no endpoints or schemas that require server validation.
7. **No audit logging or error telemetry:** Application actions are not sent to an observability service.
8. **No secrets/environment configuration:** There are currently no production credentials or environment variables.

## 11. Required APIs for a Production Backend

The following APIs would be needed if the product is intended to move beyond a frontend demo. This is a recommended future surface, not existing implementation.

| API area | Recommended operations |
|---|---|
| Authentication | Signup, login, logout, refresh session, password reset, current user |
| Exams | List exams, get modules, update selection |
| Practice | List questions, start attempt, save answers, submit attempt, calculate score |
| Mock tests | Create attempt, restore attempt, persist answers, submit, return results |
| Lessons | CRUD for lessons and modules; upload and retrieve media |
| Classes | List sessions, register, cancel, join, and manage attendance |
| Dashboard | Aggregate progress, recent work, schedules, and exam countdown |
| Admin users | Search users, view profiles, update roles, deactivate accounts |
| Analytics | Aggregated usage, enrollment, revenue, completion, and score metrics |
| Pricing | Plans, subscriptions, checkout sessions, webhooks, entitlement updates |

## 12. Verification Summary

The repository was checked for:

- Next.js API route files
- `fetch` and third-party HTTP clients
- Axios, GraphQL, and WebSocket usage
- Server Actions
- Environment variables
- Database and ORM dependencies
- Authentication SDKs
- Payment and external service SDKs
- `/api/*` navigation or handlers

No backend API or external API integration was found.
