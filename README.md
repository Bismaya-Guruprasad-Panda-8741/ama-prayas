# AMA-PRAYAS
### Government Schemes, Made Accessible to Everyone.

**A multilingual government scheme discovery and assistance platform for the citizens of Odisha.**

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-Framework-black?logo=next.js" alt="Next.js"/>
  <img src="https://img.shields.io/badge/React-UI-blue?logo=react" alt="React"/>
  <img src="https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/Vercel-Deployment-black?logo=vercel" alt="Vercel"/>
  <img src="https://img.shields.io/badge/Languages-English%20%7C%20Odia-orange" alt="Languages"/>
</p>

---

## 🌟 About the Project

Many citizens are unaware of the government welfare schemes they may be eligible for. Information is often scattered across different government portals, eligibility requirements can be difficult to understand, and language barriers make the process even harder.

**AMA-PRAYAS** aims to simplify this experience through a centralized, citizen-friendly digital platform.

Citizens can explore government schemes, provide basic information, discover potentially relevant schemes, understand eligibility requirements, view required documents, and access official application information — in English and Odia.

Our vision is simple:

**Apana Odisha. Apananka Adhikara. Apananka Prayas.**

## 🎯 The Problem We Solve

- Government scheme information is distributed across multiple websites.
- Citizens struggle to understand eligibility criteria.
- Required documents and application procedures can be confusing.
- Language barriers limit access to important information.
- Citizens may miss welfare opportunities simply because they do not know about them.

AMA-PRAYAS brings this information together in one accessible platform.

## ✨ Key Features

### 👨‍👩‍👧 Citizen Portal

- Citizen registration and login.
- Personalized citizen dashboard.
- Eligibility checking based on citizen information.
- Discovery of potentially relevant government schemes.
- Scheme details, benefits and eligibility criteria.
- Required document information.
- Application instructions and official source links.
- Citizen profile management.

### 🛡️ Admin Dashboard

- Dedicated administrator authentication.
- Admin dashboard and statistics.
- Add, edit and manage government schemes.
- Manage scheme categories.
- Maintain scheme information and eligibility rules.
- Manage English and Odia content.
- Support scheme information verification and updates.

### 🌐 Multilingual Experience

- English language support.
- Odia language support.
- Language switching for a more accessible experience.

### 📱 Responsive Interface

- Citizen-friendly user experience.
- Responsive layouts for mobile and desktop.
- Modern dashboard interfaces.
- Consistent visual identity inspired by India's tricolour and Odisha's cultural identity.

## 🧠 How It Works

1. A citizen visits the AMA-PRAYAS platform.
2. The citizen registers or logs in.
3. The citizen enters relevant information in the eligibility checker.
4. The eligibility engine evaluates the available scheme criteria.
5. The platform displays potentially relevant schemes.
6. The citizen explores benefits, required documents and application instructions.
7. The citizen can follow the provided official government links for further information.

> **Important:** Eligibility results are indicative matches based on available information. They are not official government approval, confirmation of eligibility, or a guarantee of benefits. Final eligibility and application decisions are made by the relevant government department.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack application framework |
| React.js | User interface |
| JavaScript | Application development |
| Tailwind CSS | Styling and responsive design |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modelling and operations |
| Next.js API Route Handlers | Backend APIs |
| HTTP-only session cookies | Authentication sessions |
| Vercel | Deployment platform |
| Git & GitHub | Version control and collaboration |

## 🏗️ Project Architecture

AMA-PRAYAS follows a full-stack architecture with separate public, citizen and admin experiences.

```text
                    AMA-PRAYAS
                         |
          +--------------+--------------+
          |              |              |
          v              v              v
     Public Website  Citizen Portal  Admin Dashboard
          |              |              |
          +--------------+--------------+
                         |
                         v
                  Next.js API Layer
                         |
          +--------------+--------------+
          |              |              |
          v              v              v
     Authentication   Schemes      Eligibility Engine
          |              |              |
          +--------------+--------------+
                         |
                         v
                   MongoDB Atlas
```

### Main Application Routes

| Section | Route |
|---|---|
| Homepage | `/` |
| Login | `/login` |
| Registration | `/register` |
| Citizen Dashboard | `/citizen/dashboard` |
| Eligibility Checker | `/citizen/check-eligibility` |
| Citizen Schemes | `/citizen/schemes` |
| Citizen Profile | `/citizen/profile` |
| Admin Dashboard | `/admin/dashboard` |
| Admin Schemes | `/admin/schemes` |
| Add Scheme | `/admin/schemes/add` |
| Admin Categories | `/admin/categories` |
| Admin Profile | `/admin/profile` |

## 🔌 API Overview

The application uses Next.js API Route Handlers for frontend and backend communication.

| API Endpoint | Purpose |
|---|---|
| `/api/auth/register` | Citizen registration |
| `/api/auth/login` | User authentication |
| `/api/auth/logout` | Logout |
| `/api/auth/me` | Current authenticated user |
| `/api/schemes` | Scheme information |
| `/api/schemes/[id]` | Individual scheme operations |
| `/api/categories` | Category information |
| `/api/eligibility/check` | Eligibility matching |
| `/api/admin/stats` | Admin statistics |
| `/api/admin/categories` | Admin category management |

Sensitive operations require appropriate server-side authentication and authorization.

## 🚀 Getting Started

Follow these steps to run AMA-PRAYAS locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Bismaya-Guruprasad-Panda-8741/ama-prayas.git
```

### 2. Navigate to the Project

```bash
cd ama-prayas
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory.

```env
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_secure_session_secret
```

**Environment variable requirements:**

- `MONGODB_URI`: MongoDB Atlas connection string.
- `SESSION_SECRET`: A strong, randomly generated secret of at least 32 characters.

Never commit `.env.local`, database credentials, passwords or other secrets to GitHub.

### 5. Start the Development Server

```bash
npm run dev
```

Open the application at:

```text
http://localhost:3000
```

### 6. Production Build

Check the application with:

```bash
npm run lint
npm run build
```

## 🗄️ Database

AMA-PRAYAS uses MongoDB Atlas with Mongoose for data persistence.

The shared database design covers:

- **Users:** Citizen and Admin accounts.
- **Categories:** Government scheme categories.
- **Schemes:** Scheme information, benefits and eligibility requirements.
- **Applications:** Optional application-related records where implemented.

Passwords must be stored as secure hashes, not plain text. Sensitive database fields and authentication secrets must never be exposed in API responses.

## 🎨 Design Philosophy

The interface follows a premium Indian government-tech design direction with Odisha-inspired identity.

| Colour | HEX | Purpose |
|---|---|---|
| Saffron | `#FF9933` | Highlights and primary actions |
| White | `#FFFFFF` | Backgrounds and cards |
| India Green | `#138808` | Success indicators |
| Navy Blue | `#1B365D` | Navigation and trust elements |

Our design priorities:

- Accessibility and readability.
- Mobile-first responsiveness.
- Simple navigation.
- Consistent layouts.
- Clear information hierarchy.
- English and Odia readability.

## 👥 Meet the Team

Built with dedication by a five-member team for **HackOdisha 6.0**.

| Member | Responsibility |
|---|---|
| **Debasmita Behura** | Government Scheme Research & Verification |
| **Prangya Paramita Beura** | Dataset Preparation & Documentation |
| **Himansini Panda** | Public Website & Citizen Frontend |
| **Bismaya Guruprasad Panda** | Database & Admin Frontend |
| **Girija Sankar Behera** | Backend, APIs, Authentication & Eligibility Engine |

### 🤝 One Team. One Vision. One Platform.

Each member contributes to a shared architecture, database structure, design system and API contract to keep the application integrated and consistent.

Debasmita Behura — Government Scheme Research & Verification
Prangya Paramita Beura — Dataset Preparation & Documentation
Himansini Panda — Public Website & Citizen Frontend
Bismaya Guruprasad Panda — Database & Admin Frontend
Girija Sankar Behera — Backend, APIs, Authentication & Eligibility Engine

## 🔐 Security & Responsible Information

- Authentication is handled through secure session mechanisms.
- Admin and Citizen access are role-based.
- Sensitive operations require backend authorization.
- Passwords must never be stored in plain text.
- Environment variables must remain private.
- Government scheme information should be supported by reliable official sources.
- Eligibility results must not be represented as official government decisions.

## 🌍 Project Vision

We believe access to information should not depend on language, location or technical knowledge.

AMA-PRAYAS aims to make government welfare information easier to discover, understand and navigate — helping citizens take informed steps towards the opportunities available to them.

**Making information accessible. Making opportunities discoverable.**

---

## 🏆 Built for HackOdisha 6.0

**Project:** AMA-PRAYAS  
**Category:** Government-Tech / Social Impact  
**Target Region:** Odisha, India  
**Primary Languages:** English & Odia  
**Development:** 36-Hour Hackathon

<p align="center">

### 🇮🇳 AMA-PRAYAS
**Ama Odisha. Ama Adhikara. Ama Prayas.**

*Government Schemes, Made Accessible to Everyone.*

</p>
