<div align="center">

# Campus Connect

**An AI-powered academic resource-sharing platform for engineering students.**

Campus Connect kills "resource hunting." Instead of digging through WhatsApp groups and
Drive links for last year's question paper, students get a personalized feed, faculty-verified
notes, and AI study tools that turn a 200-page PDF into something you can actually revise from.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel)](https://campus-connect-three-liart.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma)](https://www.prisma.io)
[![AWS S3](https://img.shields.io/badge/AWS_S3-569A31?style=for-the-badge&logo=amazons3&logoColor=white)](https://aws.amazon.com/s3/)
[![Gemini](https://img.shields.io/badge/Gemini_Pro-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev)

[Live Demo](https://campus-connect-three-liart.vercel.app) ·
[Features](#features) ·
[Architecture](#architecture) ·
[Getting Started](#getting-started) ·
[Roadmap](#roadmap)

</div>

---

## The problem

Ask any engineering student where they get study material and you get the same answer: a
scattered mess of senior batch WhatsApp groups, unlabelled Drive folders, and PDFs named
`scan_003.pdf`. Three things go wrong:

1. **Discovery is manual.** There is no search that understands "Unit 3 DBMS notes for my syllabus."
2. **Trust is guesswork.** You cannot tell a topper's notes from an incomplete photocopy until you have already revised from it.
3. **Material is raw.** A 40-page PYQ dump is data, not a study plan.

Campus Connect is a student-to-student platform that fixes all three: an algorithmic feed for
discovery, faculty verification for trust, and Gemini-powered tools that turn raw uploads into
summaries, predicted questions, and syllabus-mapped topic lists. It deliberately does **not**
compete with the university LMS — the LMS is top-down and official, Campus Connect is peer-driven
and current.

---

## Features

### AI study tools (StudyLab)
| Tool | What it does |
| --- | --- |
| Syllabus extractor | Upload the official syllabus PDF, get a clean unit-wise topic tree you can track against |
| PYQ exam predictor | Analyses past-year papers to surface repeat questions and high-probability topics |
| PDF summarizer | Long-form notes to structured revision summaries with key definitions pulled out |
| Doubt solver | Contextual Q&A grounded in the resource you are currently reading |

### Smart Feed
A personalized dashboard that learns from search and download behaviour, then ranks resources
by subject, semester, and recency instead of showing everyone the same list.

### Faculty verification
Professors can vet a resource and attach a gold trust badge. Verified material is boosted in
ranking, so quality wins over upload date.

### Trending engine
Live engagement scoring with a transparent formula:

```
trendScore = (likes × 3) + (downloads × 2) + recencyDecay
```

### Gamification
Upload streaks, contribution points, and a semester leaderboard — the incentive layer that keeps
a peer-sourced library from going stale.

### Modern UI
Glassmorphism surfaces, Framer Motion micro-interactions, skeleton loaders on every async
boundary, full dark mode, and responsive down to 375 px.

---

## Screenshots

> Reorder the captions below to match your images.

<table>
<tr>
<td width="50%"><b>Smart Feed dashboard</b><br/><img src="https://github.com/user-attachments/assets/108c3bf9-c871-4f32-b41c-27cc82ccd896" alt="Smart Feed dashboard"/></td>
<td width="50%"><b>Resource library and filters</b><br/><img src="https://github.com/user-attachments/assets/826a0981-c238-4a63-8944-d85caeb98658" alt="Resource library"/></td>
</tr>
<tr>
<td width="50%"><b>StudyLab — AI study tools</b><br/><img src="https://github.com/user-attachments/assets/4f3f0532-6b2c-4477-bee2-7084ea9e9497" alt="StudyLab AI tools"/></td>
<td width="50%"><b>PYQ hub and exam predictor</b><br/><img src="https://github.com/user-attachments/assets/e96367a3-8f08-4737-9cb7-929b3a1f3794" alt="PYQ hub"/></td>
</tr>
<tr>
<td width="50%"><b>Upload flow with S3 storage</b><br/><img src="https://github.com/user-attachments/assets/9c503797-33c5-4cfc-9a32-ecabd3925d21" alt="Upload flow"/></td>
<td width="50%"><b>Streaks and leaderboard</b><br/><img src="https://github.com/user-attachments/assets/53377a1e-bfe1-4b77-9c4d-59cd0bcda82c" alt="Leaderboard"/></td>
</tr>
</table>

---

## Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 14 (App Router), TypeScript | Server Components cut client JS on the feed; route handlers keep the API in one deployable |
| Styling | Tailwind CSS, Framer Motion | Utility-first with a small motion budget |
| Database | PostgreSQL (Supabase) | Relational integrity for resources, votes, and verification chains |
| ORM | Prisma | Typed queries and versioned migrations |
| Auth | Supabase Auth | Email/OAuth sessions with row-level security available |
| Storage | AWS S3 | Presigned uploads so large PDFs never pass through the app server |
| AI | Google Gemini Pro | Long-context PDF reasoning at a workable free-tier cost |
| Hosting | Vercel | Edge CDN, preview deploys per PR |

---

## Architecture

```mermaid
flowchart TD
    U[Student browser] -->|Server Components + RSC payloads| APP[Next.js 14 on Vercel Edge]

    APP -->|Prisma| DB[(PostgreSQL / Supabase)]
    APP -->|session JWT| AUTH[Supabase Auth]
    APP -->|presigned PUT/GET| S3[(AWS S3 bucket)]
    APP -->|prompt + extracted text| AI[Gemini Pro API]

    U -.->|direct upload, bypasses server| S3

    subgraph Ranking
      DB --> FEED[Smart Feed scorer]
      DB --> TREND[Trending engine]
    end

    FEED --> APP
    TREND --> APP
```

**Upload path.** The client asks the server for a presigned S3 URL, uploads straight to the
bucket, then posts only the object key and metadata back. The Node process never buffers a
100 MB PDF, which keeps serverless memory and execution time flat regardless of file size.

**AI path.** Text extraction happens server-side, the extracted text (not the file) goes to
Gemini, and results are cached against the resource ID — so the second student to summarize the
same PDF pays no API cost.

---

## Data model

```mermaid
erDiagram
    USER ||--o{ RESOURCE : uploads
    USER ||--o{ INTERACTION : performs
    USER ||--o{ STREAK : maintains
    USER ||--o{ VERIFICATION : "issues (faculty)"
    SUBJECT ||--o{ RESOURCE : contains
    RESOURCE ||--o{ INTERACTION : receives
    RESOURCE ||--o| VERIFICATION : "may have"
    RESOURCE ||--o{ AI_ARTIFACT : generates

    USER { string id string email string role int points }
    RESOURCE { string id string title string s3Key string type int semester float trendScore }
    INTERACTION { string id string type datetime createdAt }
    VERIFICATION { string id string facultyId datetime verifiedAt }
    AI_ARTIFACT { string id string kind json payload }
```

---

## API surface

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/feed` | Personalized ranked feed for the session user |
| `GET` | `/api/resources` | Search and filter by subject, semester, type |
| `POST` | `/api/resources` | Register an uploaded resource |
| `POST` | `/api/upload/presign` | Issue a short-lived S3 presigned URL |
| `POST` | `/api/interactions` | Like, download, view |
| `POST` | `/api/ai/summarize` | PDF to structured summary |
| `POST` | `/api/ai/predict` | PYQ analysis to predicted questions |
| `POST` | `/api/ai/syllabus` | Syllabus PDF to topic tree |
| `POST` | `/api/verify/:id` | Faculty verification (role-gated) |
| `GET` | `/api/leaderboard` | Semester contribution ranking |

> Adjust to match your actual route handlers before publishing.

---

## Getting started

### Prerequisites
- Node.js 18.17+
- A PostgreSQL database (Supabase project or local Postgres)
- An AWS S3 bucket + IAM user with `PutObject` / `GetObject` on that bucket only
- A Google AI Studio (Gemini) API key

### Setup

```bash
git clone https://github.com/itzmayank01/campus-connect.git
cd campus-connect

npm install
cp .env.example .env.local     # fill in the values below

npx prisma migrate dev
npx prisma db seed             # optional demo data

npm run dev                    # http://localhost:3000
```

### Environment variables

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | Pooled Postgres connection string |
| `DIRECT_URL` | Direct connection, used by Prisma migrations |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key (client-safe) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key. Never expose to the client |
| `AWS_ACCESS_KEY_ID` | IAM access key |
| `AWS_SECRET_ACCESS_KEY` | IAM secret |
| `AWS_REGION` | Bucket region, e.g. `ap-south-1` |
| `AWS_S3_BUCKET` | Bucket name |
| `GEMINI_API_KEY` | Google AI Studio key |
| `NEXT_PUBLIC_APP_URL` | Base URL for callbacks |

### Local AI services (optional)

`docker-compose.yml` runs [open-notebook](https://github.com/lfnovo/open-notebook) for StudyLab,
with SurrealDB, Prometheus and Grafana. Every published port is bound to `127.0.0.1`, so other
machines cannot reach them.

```bash
cp -n .env.example .env        # fill in the blanks; `openssl rand -hex 24` makes a value
docker compose up -d
```

If you already have a `.env`, copy the variables into it instead. To make the app use
open-notebook, set `OPEN_NOTEBOOK_API_URL=http://127.0.0.1:5055` and the same
`OPEN_NOTEBOOK_PASSWORD` in the app's env file.

#### Existing installs

Earlier versions of `docker-compose.yml` had fixed passwords. They remain public in the git
history, so choose new ones. Run `docker compose up -d` to recreate the containers with the new
port bindings. New values in `.env` are not enough where data already exists:

- **SurrealDB** keeps its old root password once `surreal_data/` has been created, so
  open-notebook cannot sign in until you change it. Keep `SURREAL_USER=root`, then run this with
  your new `SURREAL_PASSWORD` in place of `NEW_PASSWORD` (and your old password after
  `--password`, if it was not `root`):

  ```bash
  echo "DEFINE USER OVERWRITE root ON ROOT PASSWORD 'NEW_PASSWORD' ROLES OWNER;" |
    docker compose exec -T surrealdb /surreal sql --endpoint http://localhost:8000 \
      --username root --password root --multi
  docker compose restart open_notebook
  ```

- **Grafana** also keeps its old admin password:

  ```bash
  docker compose exec grafana grafana cli admin reset-admin-password 'NEW_PASSWORD'
  ```

- **open-notebook** cannot read provider API keys that were saved in its UI under the old
  encryption key. Delete them and add them again.

---

## Project structure

```
campus-connect/
├── app/
│   ├── (auth)/               # sign in, sign up
│   ├── (dashboard)/          # feed, library, studylab, leaderboard
│   ├── api/                  # route handlers
│   └── layout.tsx
├── components/
│   ├── ui/                   # primitives
│   └── features/             # feed cards, upload dropzone, AI panels
├── lib/
│   ├── ai/                   # Gemini clients + prompt templates
│   ├── s3/                   # presign helpers
│   ├── ranking/              # feed scorer, trending engine
│   └── db.ts                 # Prisma client singleton
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
└── public/
```

---

## Engineering notes

Decisions worth calling out, and their trade-offs:

- **Presigned direct-to-S3 uploads** over server-proxied multipart. Keeps serverless functions
  under memory limits and removes upload size as a scaling variable. Cost: an extra round trip
  and a stricter CORS configuration on the bucket.
- **Cached AI artifacts** keyed by resource ID and tool type. Turns a per-request API cost into a
  per-resource one. Cost: stale results if a resource is replaced, handled by invalidating on
  re-upload.
- **Denormalized `trendScore`** on the resource row, recomputed on interaction rather than
  aggregated at read time. Feed queries stay a single indexed sort instead of a join over the
  full interaction table.
- **Server Components for the feed**, client components only where interaction demands it. The
  ranked list ships as HTML, not as JSON plus a client-side renderer.
- **Role-gated verification** enforced in the route handler *and* at the database layer, not just
  hidden in the UI.

### Security
- Least-privilege IAM: the upload user can touch one bucket and nothing else
- Presigned URLs expire in minutes and carry a content-length constraint
- Server-only secrets never prefixed `NEXT_PUBLIC_`
- Input validation on every mutating route
- File type and size validated before a presign is issued

### Performance
- Route-level code splitting, `next/image` for all raster assets
- Indexed on `(subjectId, semester, trendScore)` for the hot feed query
- Skeleton loaders on every async boundary, so perceived load stays flat

---

## Deployment

Deployed on Vercel with preview environments per pull request.

```bash
npm run build
```

Production checklist:
- Set every environment variable in the Vercel project (not just Preview)
- Run `npx prisma migrate deploy` against the production database
- Configure the S3 bucket CORS policy to allow `PUT` from your production origin
- Enable an S3 lifecycle rule to move cold resources to Infrequent Access
- Block all public access on the bucket — every read goes through a presigned URL

---

## Roadmap

- [ ] Semantic search over resource content with pgvector embeddings
- [ ] Collaborative study rooms with shared annotations
- [ ] Spaced-repetition flashcards generated from summaries
- [ ] Mobile app (React Native / Expo)
- [ ] Institution-level analytics for faculty
- [ ] Offline resource caching via PWA

---

## Contributing

Issues and pull requests are welcome.

1. Fork the repository and create a branch: `git checkout -b feature/your-feature`
2. Commit with clear messages: `git commit -m "feat: add semantic search"`
3. Push and open a pull request describing what changed and why

---

## License

Distributed under the MIT License. See `LICENSE` for details.

---

## Author

**Mayank Thakur** — Cloud, DevOps and SRE
[GitHub](https://github.com/itzmayank01) · [LinkedIn](https://linkedin.com/in/mayankthakur1)

<div align="center">

If Campus Connect saved you a night of hunting for notes, consider starring the repo.

</div>
