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

[Problem](#-the-problem) · [Solution](#-the-solution) · [Why it's different](#-what-makes-it-different) · [Features](#-features) · [Dev Console](#-dev-console-upload-edit-run-commit) · [Tour](#-product-tour) · [Workflow](#️-architecture--workflow) · [Tech stack](#️-tech-stack) · [How to use](#-how-to-use-it) · [Roadmap](#️-roadmap)

<img src="https://raw.githubusercontent.com/Archiusx/Icube-Project-Management-System/54a0c6324b2cf43d87a9969e8de50935c0e68086/Screenshots/Dashboard.jpeg" alt="ICube PMS dashboard" width="900">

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

<p align="center"><img src="https://raw.githubusercontent.com/Archiusx/Icube-Project-Management-System/6131181718fd142cb74a647ef25f6b9010014b5a/Screenshots/image_a09bd04a.jpg" alt="ICube icon pack" width="420"></p>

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
Screenshots from the live app.

### 🏠 Dashboard
Your projects, tasks and deadlines at a glance.

<p align="center"><img src="https://raw.githubusercontent.com/Archiusx/Icube-Project-Management-System/54a0c6324b2cf43d87a9969e8de50935c0e68086/Screenshots/Dashboard.jpeg" alt="Dashboard" width="900"></p>

### 📊 My Projects
All your projects with status, category and progress in one place.

<p align="center"><img src="https://raw.githubusercontent.com/Archiusx/Icube-Project-Management-System/54a0c6324b2cf43d87a9969e8de50935c0e68086/Screenshots/Myprojects-section.jpeg" alt="My Projects" width="900"></p>

### 🗂️ Project files
Folders, documents, diagrams and design assets live next to the tasks they belong to.

<p align="center"><img src="https://raw.githubusercontent.com/Archiusx/Icube-Project-Management-System/54a0c6324b2cf43d87a9969e8de50935c0e68086/Screenshots/Project-file-section.jpeg" alt="Project files" width="900"></p>

### 💻 Dev Console (code space)
Browse, edit, run and commit code without leaving the project.

<p align="center"><img src="https://raw.githubusercontent.com/Archiusx/Icube-Project-Management-System/54a0c6324b2cf43d87a9969e8de50935c0e68086/Screenshots/Code-space.jpeg" alt="Dev Console code space" width="900"></p>

### 🧩 Extensions
A built-in tool library: draw.io, Excalidraw, Penpot, Mermaid, PlantUML, dbdiagram.io and more, installed per project.

<p align="center"><img src="https://raw.githubusercontent.com/Archiusx/Icube-Project-Management-System/54a0c6324b2cf43d87a9969e8de50935c0e68086/Screenshots/Extensions.jpeg" alt="Extensions" width="900"></p>

## 🏗️ Architecture & workflow

The app runs in your browser. Anything that needs a secret key goes through a small server function. From Google sign-in to shipping, this is who does what: member, creator and developer, platform admin, and the ICube system.

<p align="center"><img src="https://raw.githubusercontent.com/Archiusx/Icube-Project-Management-System/8a6210b1001debd9cb24c9a2f2a9bcfec9459521/Screenshots/image_199bec56.jpg" alt="ICube PMS workflow diagram" width="900"></p>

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

## ⚡ How to use it

1. **Sign in** with your Google account.
2. **Wait for approval.** An admin approves new accounts, and the page updates by itself once you are in.
3. **Create a project**, add tasks to the Kanban board and invite your teammates by e-mail.
4. **Design**: create ER diagrams, schemas, flowcharts and UI wireframes inside Files.
5. **Build**: upload your code to the Dev Console, edit it, run it and commit.
6. **Document and present**: write Docs, Sheets and Slides, then chat with your team.

Works on phone, tablet and desktop, in light and dark mode.

## 📁 Project structure
```text
api/         AI, code run, file upload and music functions
Screenshots/ app screenshots and icon pack
index.html   web application
```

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
