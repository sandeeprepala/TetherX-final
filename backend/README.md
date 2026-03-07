# MedFlow Backend - Clinical Workflow & AI API

This is the Node.js/Express server powering the MedFlow healthcare platform, providing RESTful endpoints for patient triage, clinical record management, and department workflows.

## 🛠️ Key Technologies
- **Node.js** & **Express**
- **MongoDB** with **Mongoose**
- **JWT** for secure user authentication
- **Gemini AI API** for diagnostic suggestions
- **Bcrypt.js** for secure password hashing

## 📂 Architecture
- **Controllers**: Decoupled business logic (Auth, Triage, Workflow).
- **Models**: Unified schemas for Users, Clinical Requests, and Multi-stage Stages.
- **Middleware**: Role-based access control (RBAC) and request validation.

## ⚙️ Environment Configuration
Required `.env` variables:
```env
PORT=5000
MONGO_URI=your_mongo_url
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_google_ai_key
```

## ⚡ Setup
```bash
npm install
node seedWorkflows.js # Optional: Initial clinical templates
npm run dev
```

## 📋 Core API Endpoints
- `POST /api/auth/register` (Role-based registration)
- `POST /api/cases/create` (Initiate triage)
- `PUT /api/cases/treat/:id` (Doctor record Update)
- `GET /api/requests/user/:id` (Role-specific workflow fetching)

---
*Refer to the [Root README](../README.md) for full-stack integration and production deployment.*
