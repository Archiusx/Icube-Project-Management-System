<div align="center">

#  ICube PMS
## Design, build and deliver software in one workspace.
**A software system design and delivery platform: planning, architecture, data modelling, code and documentation.**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Groq](https://img.shields.io/badge/Groq_AI-F55036?style=for-the-badge)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![WebRTC](https://img.shields.io/badge/WebRTC-333333?style=for-the-badge&logo=webrtc&logoColor=white)

[Problem](#-the-problem) · [Solution](#-the-solution) · [Why it's different](#-what-makes-it-different) · [Features](#-features) · [Dev Console](#-dev-console-upload-edit-run-commit) · [Tour](#-product-tour) · [Architecture](#️-architecture) · [Tech stack](#️-tech-stack) · [Setup](#-getting-started) · [Roadmap](#️-roadmap)

![ICube PMS dashboard](docs/screenshots/1-dashboard.png)

</div>

---

## 🎯 The problem

Anyone who has built software knows this: the plan is in one app, the diagrams are in another, the code is somewhere else, and the documents are written at the end. People spend time searching and copying instead of building.

| What happens | Why it hurts |
|---|---|
| Tasks live in one app, diagrams in another, code in a third | Context is lost between design and delivery |
| Files are passed around in group chats | Nobody knows which version is final |
| Documentation is written after the fact | Documentation drifts from what was built |
| Deadlines are tracked from memory | Work slips until it is urgent |

**Problem statement:** software teams lack a single workspace that connects system design, code, documentation and delivery.

## 💡 The solution

**ICube PMS** keeps all of this in one place. Your team plans the work, draws the system, writes and runs code, and prepares documents inside the same project, so everyone sees the same thing.

```mermaid
flowchart LR
  A[💭 Idea] --> B[📋 Plan<br/>Board, deadlines]
  B --> C[📐 Design<br/>ER, schema, UI]
  C --> D[💻 Build<br/>Dev Console]
  D --> E[📝 Document<br/>Word, Sheets, PDF]
  E --> F[🎤 Present<br/>Slides]
```

## 🚀 What makes it different

<table>
<tr>
<td width="50%" valign="top">

### 📐 Engineering design built in
ER diagrams, relational tables, Star and Snowflake schemas, swimlanes, UI wireframes and architecture diagrams live **inside the project**, next to the tasks they describe.
</td>
<td width="50%" valign="top">

### ✨ Describe it, see it
Type a workflow or system in plain English and get an editable diagram. AI also helps draft and polish text, slides and notes.
</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🔁 One project, whole lifecycle
Plan, design, code, document, present and discuss without moving files between apps.
</td>
<td width="50%" valign="top">

### 🪶 Lightweight by design
No heavy front-end framework or build step. Runs in the browser, with a data-saver mode for limited connections.
</td>
</tr>
</table>

**Built for:** software teams · system designers and architects · developers · product teams

---

## 💻 Dev Console: upload, edit, run, commit

A repository-style code space inside each project.

| Step | What you can do |
|---|---|
| **Upload** | Bring in a codebase as a ZIP |
| **Browse** | Navigate folders and files |
| **Edit** | Change code in the browser and organise it in stacks |
| **Run** | Execute code through OneCompiler, with output and errors |
| **Commit** | Save changes with a message |
| **History** | Review who committed what |
| **Download** | Export the repository as a ZIP |

## 🧠 Software system design capability

| Design stage | Tooling |
|---|---|
| Requirements and planning | Projects, tasks, linked-project dependencies, calendar |
| Process design | AppFlow charts, Swimlane / BPMN |
| System architecture | 50+ architecture node types, AI text-to-diagram |
| Data modelling | Conceptual model, ER diagram, relational tables with keys and SQL |
| Data warehousing | Star and Snowflake schemas |
| Interface design | `.ui` wireframe editor |
| Implementation | Dev Console |
| Documentation | Docs, Sheets, Slides, PDF |

## ✨ Features

<table>
<tr>
<td width="33%" valign="top">

### 📊 Projects
- Active, Planning, Completed and Archived status
- Category and due date
- Linked projects (dependencies)
- GitHub and Canva links
- Overview with recent activity

</td>
<td width="33%" valign="top">

### ✅ Tasks
- Kanban board: To Do, In Progress, Done
- Priorities, tags and subtasks
- Assignees and overdue alerts
- Search, filters and sorting
- All-tasks view

</td>
<td width="33%" valign="top">

### ⏰ Planning & Time
- Deadlines screen
- Calendar with events
- Planning tab
- Notifications
- Home dashboard

</td>
</tr>
<tr>
<td width="33%" valign="top">

### 💬 Communication
- Project team chat
- Direct messages
- Voice messages
- 1-to-1 and group calls (mute, speaker)

</td>
<td width="33%" valign="top">

### 🏘️ Communities
- Forum posts
- Announcements
- Member management

</td>
<td width="33%" valign="top">

### 🏅 Gamification
- Team leaderboard
- Levels from Bronze to Supreme
- Milestones
- AI profile overview

</td>
</tr>
<tr>
<td width="33%" valign="top">

### 🤖 AI Tools
- Summarize, Write, Edit, Shorten
- Describe, Enhance
- AutoGenerate slides, notes and rows
- Text to flowchart

</td>
<td width="33%" valign="top">

### 💻 Dev Console
- Run code through OneCompiler
- Repository view: browse and edit
- Commit history
- ZIP upload and download

</td>
<td width="33%" valign="top">

### 🛡️ Admin
- User approval, block and unblock
- Usage, engagement and retention analytics
- User export

</td>
</tr>
<tr>
<td width="33%" valign="top">

### 🎨 Personalisation
- Light and dark mode
- Accents: Indigo, Ocean, Sunset, Forest, Grape, Rose
- Phone, tablet and desktop layouts

</td>
<td width="33%" valign="top">

### 🗂️ Files
- Folders, grid and list views
- Sticky-note reminders
- Voice, links and embeds
- File edit history

</td>
<td width="33%" valign="top">

### 🎓 Prep Track (restricted access)
- Subjects and topic checklists
- Revision questions
- Mock interview mode

</td>
</tr>
</table>

## 🧩 In-app assets (create inside Files)

| Asset | Use it for |
|---|---|
| AppFlow chart | App and process flows (Start, End, Process, Input, Output, Decision) |
| Conceptual Model | Entities, attributes and relationships |
| Relational Table | Tables, primary and foreign keys, SQL schema |
| Star Schema | Fact and dimension warehouse design |
| Snowflake Schema | Normalised dimension design |
| ER Diagram | Database entity relationship design |
| Swimlane / BPMN | Business processes across roles |
| UI Design (`.ui`) | Wireframes and screen mock-ups |
| Word document | Rich-text documents |
| Excel sheet | Spreadsheets |
| PowerPoint | Slide decks |
| PDF | PDF documents |
| Text note | Quick notes |

**Architecture shapes:** User, Browser, Mobile, API, API Gateway, Authentication, Authorization, Database, Cache, Storage, File Storage, Queue, Message Broker, Event, Server, Microservice, Container, Kubernetes, Docker, Load Balancer, Reverse Proxy, Firewall, Network, Internet, CDN, DNS, Email, Notification, Payment, Search, Analytics, Monitoring, Logging, Configuration, Settings, Secret, Encryption, Certificate, Scheduler, AI/LLM, Vector DB, External Service, Third-party API, CI/CD, Git, Cloud, Backup, Error, Success, Warning.

## 🎨 Icon pack
Every file, asset and architecture icon used in the app.

![Icon pack](docs/icon-pack.png)

## 📎 Supported file types

| Type | Formats |
|---|---|
| Documents | PDF, DOC, DOCX |
| Spreadsheets | XLS, XLSX, CSV |
| Presentations | PPT, PPTX |
| Images | JPG, PNG, GIF, WEBP, BMP, SVG, TIFF, AVIF, HEIC |
| Video | MP4, MOV, AVI, MKV, WEBM, M4V, 3GP |
| Other | ZIP and any other file (stored and downloadable) |

Upload and storage support differs from preview and editing: some formats can only be downloaded.

## 🔄 Synchronisation
- **Instant:** your own changes refresh the open screen immediately.
- **Real time:** Supabase Realtime pushes teammates' changes (enable it for the `docs` table).
- **Fallback:** periodic refresh if the live connection drops.
- **Fast reload:** recent data is cached in the browser (IndexedDB).
- **Data saver:** reduces background downloads.

## 🤝 Collaborative workspace model
```mermaid
flowchart TD
  W[Workspace: your personal grouping] --> P[Project]
  P --> M[Members and invites]
  P --> T[Tasks and events]
  P --> F[Files and diagrams]
  P --> C[Team chat and code]
  CM[Community] --> D[Forums and announcements]
```
Workspaces group your projects privately. Project members share tasks, files and chat. Direct messages are limited to people who share a project. Email invites attach when the person first signs in.

## 📸 Product tour
Captured from the app in a desktop browser with sample data.

| Dashboard | Projects |
|:---:|:---:|
| ![Dashboard](docs/screenshots/1-dashboard.png) | ![Projects](docs/screenshots/2-projects.png) |
| **Kanban board** | **Task list** |
| ![Board](docs/screenshots/3-project.png) | ![Tasks](docs/screenshots/4-tasks.png) |
| **Calendar** | **Chat** |
| ![Calendar](docs/screenshots/6-calendar.png) | ![Chat](docs/screenshots/7-chat.png) |
| **Team leaderboard** | |
| ![Team](docs/screenshots/8-team.png) | |

## 🏗️ Architecture

The app runs in your browser. Anything that needs a secret key goes through a small server function.

![System architecture](docs/architecture.png)

## 🏊 How the work flows

From creating a project to checking progress, this is who does what.

![Swimlane diagram](docs/swimlane.png)

## 🗃️ Relational schema

This is the logical data model. Physically, every record is stored as JSON in one Supabase table, `docs (collection, id, data)`, so these links are handled by the app, not by database foreign keys.

```mermaid
erDiagram
  USERS ||--o{ PROJECTS : owns
  USERS }o--o{ PROJECTS : "member of"
  USERS ||--o{ WORKSPACES : owns
  USERS ||--o{ NOTIFICATIONS : receives
  USERS }o--o{ MESSAGES : "takes part"
  USERS }o--o{ COMMUNITIES : joins
  PROJECTS ||--o{ TASKS : has
  USERS ||--o{ TASKS : "assigned to"
  PROJECTS ||--o{ EVENTS : schedules
  PROJECTS ||--o{ FILES : stores
  FILES ||--o{ FILES : "folder contains"
  PROJECTS ||--o{ DEVFILES : contains
  COMMUNITIES ||--o{ POSTS : has
  COMMUNITIES ||--o{ ANNOUNCEMENTS : has
  USERS { string id PK
    string username
    string email }
  PROJECTS { string id PK
    string ownerId FK
    array memberIds
    string status }
  TASKS { string id PK
    string projectId FK
    string assigneeId FK
    string status
    string priority }
  EVENTS { string id PK
    string projectId FK
    date date }
  FILES { string id PK
    string projectId FK
    string folderId FK
    string type }
  MESSAGES { string id PK
    string convoId
    array participants }
```

### How a change reaches your team
```mermaid
sequenceDiagram
  actor A as You
  participant App as ICube
  participant DB as Supabase
  actor B as Teammate
  A->>App: Move task to Done
  App->>DB: Save
  App-->>A: Screen refreshes
  DB-->>B: Realtime update
```

## 🛠️ Tech stack

| Layer | Technology | Why |
|---|---|---|
| Frontend | HTML, CSS, JavaScript | Fast to load, no build step |
| Authentication | Firebase Auth | Google sign-in |
| Data and live sync | Supabase | Postgres with Realtime |
| Server | Vercel Functions | Keeps API secrets out of the browser |
| AI | Groq `openai/gpt-oss-120b` | Quick text and diagram generation |
| Code execution | OneCompiler | Run code without local setup |
| Storage | Cloudinary | Signed file uploads |
| Calls | WebRTC | Peer-to-peer audio and video |
| Documents | SheetJS, Mammoth, jsPDF, PptxGenJS, html2canvas | Import and export |
| Analytics UI | Chart.js | Admin dashboards |

## ⚡ Getting started

### Prerequisites
- A [Firebase](https://firebase.google.com) project with **Google sign-in** enabled
- A [Supabase](https://supabase.com) project
- A [Cloudinary](https://cloudinary.com) account (file storage)
- A [Groq](https://console.groq.com) API key (AI tools)
- A [OneCompiler](https://onecompiler.com) API key (code execution)
- Optional: a [Jamendo](https://devportal.jamendo.com) client ID (music player)
- [Node.js](https://nodejs.org) and the [Vercel CLI](https://vercel.com/docs/cli) (`npm i -g vercel`)

### 1. Clone
```bash
git clone https://github.com/archiusx/Icube-Project-Management-System.git
cd Icube-Project-Management-System
```

### 2. Configure the front end
Open `index.html` and set:
- your Firebase config (`firebaseConfig`)
- `SUPABASE_URL` and `SUPABASE_KEY` (publishable key only, never a secret key)
- `SUPER_ADMIN_EMAIL`, the account that gets admin rights

### 3. Create the Supabase table
```sql
create table docs (
  collection text not null,
  id text not null,
  data jsonb not null default '{}'::jsonb,
  primary key (collection, id)
);
alter table docs enable row level security;
```
Then add Firebase as a third-party auth provider, write Row Level Security policies before real use, and enable Realtime for the `docs` table.

### 4. Environment variables (Vercel)

| Variable | Used by | Purpose |
|---|---|---|
| `GROQ_API_KEY` | `api/ai.js` | AI tools |
| `onecompiler_api_key` | `api/run.js` | Code execution |
| `CLOUDINARY_CLOUD_NAME` | `api/upload.js`, `api/sign-upload.js`, `api/delete-file.js` | File storage |
| `CLOUDINARY_API_KEY` | same as above | File storage |
| `CLOUDINARY_API_SECRET` | same as above | File storage |
| `JAMENDO_CLIENT_ID` | `api/play.js` | Music player (optional) |

### 5. Run or deploy
```bash
vercel dev          # local development
vercel --prod       # deploy
```

## 🔌 Serverless API

| Endpoint | Method | What it does |
|---|---|---|
| `/api/ai` | POST | Groq-powered text, slide and diagram generation |
| `/api/run` | POST | Runs code through OneCompiler |
| `/api/sign-upload` | POST | Returns a signed Cloudinary upload signature |
| `/api/upload` | POST | Server-side file upload to Cloudinary |
| `/api/delete-file` | POST | Deletes a stored file |
| `/api/play?q=` | GET | Searches full-length tracks on Jamendo |

All secrets stay in these functions; the browser never sees them.

## 📁 Project structure
```text
Icube-Project-Management-System/
├── api/
│   ├── ai.js            # AI tools (Groq)
│   ├── run.js           # Code execution (OneCompiler)
│   ├── sign-upload.js   # Signed Cloudinary uploads
│   ├── upload.js        # File upload
│   ├── delete-file.js   # File deletion
│   ├── play.js          # Music search (Jamendo)
│   └── sample.txt       # Sample file used for testing
├── docs/                # Screenshots, icon pack, diagrams
├── index.html           # The whole web application
└── README.md
```

## 🔐 Security notes
- Keep `GROQ_API_KEY`, Cloudinary and OneCompiler keys in Vercel environment variables only.
- Only the Supabase **publishable** key belongs in `index.html`. Turn on Row Level Security before real use.
- New accounts wait for admin approval before entering the workspace (the admin can approve, reject, block or unblock from the Admin screen).

## 🗺️ Roadmap
- [ ] Verify sign-in tokens on every server function and add rate limits
- [ ] Publish tested Row Level Security policies
- [ ] Split the frontend into modules and add automated tests
- [ ] AI planner that turns a goal into tasks, with user approval
- [ ] Offline support

## ⚠️ Current limitations
AI output needs review; free-tier quotas apply; internet is required; calls may fail on strict networks without a TURN server.

## 👨‍💻 Author
**Piyush Rajesh Deshkar**, Developer and Project Lead

## 📄 License
© 2026 Piyush Rajesh Deshkar. **All rights reserved.** See [LICENSE](LICENSE) and [COPYRIGHT](COPYRIGHT).
