# Unified Database Hub (Next.js Multi-Cloud Control Plane)

A production-grade, highly responsive administrative control panel built with Next.js. This application demonstrates advanced multi-tenant architectural routing by connecting a unified frontend workspace to three separate remote database engines and providers simultaneously. 

---

## 🚀 Unified Infrastructure Overview

This system allows a user to toggle between different database engines dynamically, offering isolated custom inventories for each provider:

| Database Engine | Cloud Host Provider | Architecture Type | Data Schema Model |
| :--- | :--- | :--- | :--- |
| **MongoDB** | Atlas Cluster | Document (NoSQL) | Flexible JSON Collections |
| **MySQL v8** | Aiven Cloud | Relational (SQL) | Structured Columnar Tables |
| **PostgreSQL** | Neon Serverless | Serverless Relational | Dynamic Parameterized Row Arrays |

---

## ⚡ Engineering Highlights & Core Features

* **Unified Serverless Infrastructure:** Built utilizing custom Next.js API route segments decoupled across isolated processing drivers (`/lib`) to eliminate connection bleeding between clusters.
* **NoSQL Integration Layer:** Connects to an Atlas cluster (`myDBOnline`) via Mongoose ODM to perform dynamic, document-based mutations.
* **Relational MySQL Pipeline:** Establishes highly secure connection pools directly to an Aiven Cloud instance to manipulate strict relational schemas.
* **Serverless PostgreSQL Operations:** Targets an AWS Singapore region Neon cluster using parameterized transactional queries with `RETURNING` clauses for real-time frontend mapping.
* **Premium Tailored UI:** Fully responsive dashboard system using CSS Grid configurations, dynamic route transitions, state-aware feedback forms, and individual tabular layout panels.

---

## 🛠️ Local Environment Secrets (`.env.local`)

To run this unified multi-cloud ecosystem locally, instantiate a `.env.local` file in your root workspace containing all three independent string tokens:

```env
PORT=3000

# 1. MONGODB ATLAS KEY
MONGODB_URI=mongodb+srv://<USER>:<ENCODED_PASSWORD>@cluster0.mongodb.net/myDBOnline

# 2. AIVEN MYSQL CONNECTION POOL STRING
MYSQL_URL=mysql://avnadmin:your_secure_aiven_password@mysql-1c925899-curiouscoder0001-482d.h.aivencloud.com:12345/defaultdb

# 3. NEON POSTGRESQL SERVERLESS LINK
POSTGRES_URL=postgres://avnadmin:your_secure_neon_password@ep-fancy-glitter-aouvon8a-pooler.c-2.ap-southeast-1.aws.neon.tech/myDBOn?sslmode=verify-full




├── src/
│   ├── app/                 # Next.js App Router Architecture
│   │   ├── (users)/         # Dynamic routing groups
│   │   ├── favicon.ico      # Custom asset branding
│   │   ├── globals.css      # Core Tailwind utility configuration imports
│   │   ├── layout.js        # Global viewport shell context provider
│   │   └── page.jsx         # Unified Dashboard Hub landing controller
│   ├── lib/                 # Core decoupling engine layer
│   │   ├── mongoDB_Atlas.js # Atlas connection runtime module
│   │   ├── mySQL_Aiven.js   # Aiven connection pool architecture
│   │   └── pg_Neon.js       # Neon serverless client infrastructure
│   ├── models/              # Schema validation abstractions
│   │   ├── mongoDB_Model.js
│   │   ├── mySQL_Model.js
│   │   └── pg_Model.js
│   └── schemas/             # Strict backend serialization boundaries
│       └── mongoDBSchema.js
├── .env.local               # Private local multi-cloud access tokens (ignored)
├── .gitignore               # Strict version isolation parameters
├── next.config.js           # Next.js engine runtime overrides
├── package.json             # Root dependency ecosystem catalog
└── README.md                # System documentation architecture maps