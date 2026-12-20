# Backend and Integration API Documentation

## 1. Executive Summary

This project is a Next.js 16 application using the App Router and React 19. It does **not** currently implement an HTTP backend, REST API, GraphQL API, server action, database, or external API client.

No files matching `route.ts`, `route.js`, `route.tsx`, server actions, or API route directories are present. Searchable source code also contains no `fetch`, `axios`, `XMLHttpRequest`, WebSocket, Server-Sent Events, or server SDK usage.

Consequently, the application's backend-like behavior is simulated entirely in browser code and in static TypeScript modules.

## 2. API Inventory

### 2.1 HTTP APIs

| API | HTTP Method | Status | Purpose |
|---|---|---|---|
| None | — | Not implemented | There are no application REST, GraphQL, or RPC endpoints in the current repository. |

### 2.2 Next.js Server/API Capabilities

| Capability | Use in Project | Purpose |
|---|---|---|
| App Router pages | Active | Render application UI under `src/app`. |
| Dynamic route: `/exams/[examId]/modules` | Active | Render exam-module pages using the exam ID from the URL. |
| `generateStaticParams()` | Active | Pre-generates routes for IELTS, PTE, TOEFL, and GRE at build time. |
| Server actions | Not found | No mutations or server-side form handlers are implemented. |
| Route handlers | Not found | No `route.ts` or `route.js` handlers are implemented. |
| Middleware | Not found | No authentication or request middleware is implemented. |

## 3. Application Routes

These are Next.js UI routes, not backend APIs.

| Route | Functional Area | Behavior |
|---|---|---|
| `/` | Marketing | Landing page for exam preparation. |
| `/login` | Authentication | Demo login for admin or regular-user credentials. |
| `/signup` | Registration | Collects form fields and redirects without creating a persisted account. |
| `/pricing` | Commerce UI | Displays static plans and selected-exam price adjustments. |
| `/exams` | Exam selection | Allows an exam to be selected and routes to pricing or modules. |
| `/exams/[examId]/modules` | Exam modules | Displays static modules for the selected exam. |
| `/dashboard` | Student dashboard | Displays static dashboard data for the selected exam. |
| `/dashboard/practice` | Practice | Runs a static practice question flow. |
| `/dashboard/mock-test` | Mock test | Runs an in-memory 45-minute mock test. |
| `/dashboard/results` | Results | Displays static demo results. |
| `/dashboard/classes` | Lessons | Displays static lesson plans. |
| `/dashboard/profile` | Profile | Static profile UI. |
| `/admin/login` | Admin login | Demo admin authentication. |
| `/admin` | Admin dashboard | Protected only by a browser session flag. |
| `/admin/exams` | Exam management | Static exam-management UI. |
| `/admin/[examId]` | Lesson management | Add, edit, delete, reorder, and preview local lesson objects. |
| `/admin/users` | Student directory | Static student-management UI. |
| `/admin/analytics` | Analytics | Static financial and analytics UI. |

## 4. Internal Module APIs

### 4.1 Exam Context

**Source:** `src/context/exam-context.tsx`

| Export | Type | Purpose |
|---|---|---|
| `ExamId` | TypeScript union | Defines allowed exam IDs: `IELTS`, `PTE`, `TOEFL`, `GRE`. |
| `ExamProvider` | React component | Holds the selected exam in React state and persists it in `localStorage`. |
| `useExam()` | React hook | Returns `selectedExam`, `setSelectedExam`, and `clearExam`. |

**Persistence**

- Key: `cognitive-sanctuary-exam`
- Read: after provider mount
- Write: when an exam is selected
- Delete: when the exam is cleared

### 4.2 Exam Data and Practice Module

**Source:** `src/lib/data.ts`

| Export | Type | Purpose |
|---|---|---|
| `EXAMS` | Static array | Provides exam titles and descriptions. |
| `EXAM_MODULES` | Record | Maps each exam to its skill modules and optional practice section. |
| `PRICING_PLANS` | Static array | Supplies Basic, Professional, and Elite demo pricing plans. |
| `examPriceAdjust(exam)` | Function | Returns a demo price adjustment for the selected exam. |
| `PRACTICE_SECTIONS` | Static array | Lists supported practice sections. |
| `PRACTICE_QUESTIONS_BY_EXAM` | Record | Contains exam-specific demo questions and correct-answer indexes. |
| `isExamIdString(value)` | Type guard | Validates that a nullable string is a supported exam ID. |
| `practiceQuestionsForExam(exam)` | Function | Returns the question bank for an exam, defaulting to IELTS. |
| `MOCK_QUESTIONS` | Static array | Supplies eight demo mock-test questions. |
| `DASHBOARD_PROGRESS` | Static object | Supplies demo overall and section progress values. |
| `MOCK_RESULTS` | Static object | Supplies demo mock-test results. |

### 4.3 Exam Recommendation Module

**Source:** `src/lib/exam-matcher.ts`

| Export | Type | Purpose |
|---|---|---|
| `EXAM_MATCHER_QUESTIONS` | Static array | Defines recommendation questions and weighted answer scores. |
| `computeMatcherResults(choiceIndexes)` | Function | Totals scores for all exams and returns sorted results with percentages summing to 100. |

The result is local recommendation logic only; it is not an AI service or external scoring API.

### 4.4 Dashboard Content Module

**Source:** `src/lib/dashboard-by-exam.ts`

| Export | Type | Purpose |
|---|---|---|
| `DASHBOARD_BY_EXAM` | Record | Maps each exam to demo scores, section progress, schedule, and recent activity. |
| `dashboardContentForExam(exam)` | Function | Returns dashboard content for an exam or `null` when no exam is selected. |

### 4.5 Lesson Module

**Source:** `src/lib/class-sessions.ts`

| Export | Type | Purpose |
|---|---|---|
| `LESSON_PLANS` | Static array | Supplies reading, writing, and listening lesson plans. |
| `Lesson` | Type | Defines lesson identity and display metadata. |
| `LessonPlan` | Type | Defines a lesson plan containing lesson entries. |

## 5. Browser APIs and Client-Side Interfaces

### 5.1 Web Storage

| API | Storage Key | Purpose |
|---|---|---|
| `localStorage.getItem/setItem/removeItem` | `cognitive-sanctuary-exam` | Stores the selected exam. |
| `localStorage.getItem/setItem/removeItem` | `cognitive-sanctuary-exam-date` | Stores the exam date and supports countdown calculation. |
| `sessionStorage.getItem/setItem/removeItem` | `admin-auth` | Stores a demo admin-authentication flag for the browser tab session. |

**Authentication limitation:** `admin-auth = "true"` is only a client-side session flag. It does not provide secure authentication or authorization.

### 5.2 Timer and Date APIs

| API | Location | Purpose |
|---|---|---|
| `setInterval` | Mock-test page | Decrements the 45-minute test countdown each second. |
| `setTimeout` | Admin-login page | Simulates a short login delay. |
| `Date`, `toISOString()`, `toLocaleDateString()` | Exam-date components | Calculates days remaining and formats exam dates. |
| `requestAnimationFrame` | Exam recommendation quiz | Scrolls to exam cards after a quiz selection. |

### 5.3 File and Drag-and-Drop APIs

The admin lesson editor uses browser file APIs:

- `<input type="file" accept="video/*">`
- `DataTransfer.files`
- `File.type`
- `File.name`
- `URL.createObjectURL()`
- HTML `<video>` with the generated object URL

Uploaded video files remain local to the browser session. They are not transmitted to a backend and are not persisted.

### 5.4 Navigation APIs

The project uses Next.js navigation APIs:

- `useRouter().push()`
- `useRouter().replace()`
- `usePathname()`
- `useSearchParams()`
- `next/link`
- Dynamic route parameters

These APIs perform client-side page navigation and URL-state access; they do not issue application API requests.

## 6. Authentication and Authorization Interfaces

### Student Login

**Implementation:** `src/app/login/page.tsx`

- Validates email and password against hard-coded demo credentials.
- Redirects a matching demo user to `/exams`.
- Redirects a matching admin account to `/admin`.
- Returns an in-page error for invalid credentials.
- Does not create, store, retrieve, or refresh real user sessions.

### Signup

**Implementation:** `src/app/signup/page.tsx`

- Collects name, email, and password.
- Performs HTML form validation only.
- Redirects to `/exams`.
- Stores no account data and performs no network request.

### Admin Login and Guard

**Implementation:** `src/app/admin/login/page.tsx` and `src/app/admin/layout.tsx`

- Validates credentials against hard-coded demo constants.
- Stores `admin-auth=true` in `sessionStorage`.
- Redirects unauthenticated admin-route users to `/login`.
- Removes the flag on logout.

This is UI demonstration logic and must not be considered production authentication.

## 7. External Integrations

| Integration | Status | Purpose |
|---|---|---|
| Google Inter font via `next/font/google` | Build/runtime framework integration | Loads the Inter font with the Latin subset. |
| No third-party HTTP APIs | Not implemented | No payment, email, analytics, video, database, or identity providers are connected. |
| No API keys or environment variables | Not found | The repository has no current external API configuration. |

## 8. Data and Mutation Behavior

All current data is static or browser-local:

- Exam selection is stored in local storage.
- Exam dates are stored in local storage.
- Admin authentication is stored in session storage.
- Practice answers and mock-test choices exist only in React state.
- Recommendation scores are calculated in browser memory.
- Added or modified admin lessons exist only in component state.
- Video previews use temporary browser object URLs.
- Reloading can reset state that has not been written to local or session storage.

## 9. Production Integration Requirements

Before this project is deployed as a production system, the following API surfaces would need to be implemented:

1. Authentication and session management.
2. User registration and password reset.
3. Exam and lesson CRUD APIs.
4. Practice question and mock-test delivery APIs.
5. Answer submission and score persistence.
6. Dashboard analytics and student progress APIs.
7. Admin student directory and financial reporting APIs.
8. Secure video upload and storage APIs.
9. Exam-date persistence and synchronization.
10. Payment and subscription APIs.

## 10. Security and Reliability Notes

- Hard-coded demo credentials must be replaced before production use.
- Session storage cannot enforce authorization; server-side authentication is required.
- Static pricing and exam data can be viewed and modified in the browser.
- React state and browser storage must not be treated as durable database storage.
- Video object URLs are local preview resources and are not uploaded.
- No access-control, rate limiting, CSRF protection, audit logging, encryption, or secret management is currently implemented.
