# MedFlow (TetherX) - Healthcare Operations & AI Triage Platform

![MedFlow Mockup](https://via.placeholder.com/1200x600/1e293b/14b8a6?text=MedFlow+Platform+Interface)

MedFlow is a state-of-the-art healthcare operations platform designed to streamline patient intake, automate clinical workflows, and enhance diagnostic accuracy through advanced AI integration. Built with a premium SaaS aesthetic and robust full-stack architecture, MedFlow bridges the gap between patient symptoms and specialist care.

---

## 🚀 Key Features

### 📋 Intelligent Triage System
*   **Dynamic Intake Forms**: Symptom reporting with severity assessment and onset duration tracking.
*   **Case Priority Index**: Automated algorithmic scoring for case prioritization (Critical/High/Medium/Low).
*   **Specialist Review Queue**: A sleek real-time interface for doctors to manage pending clinical records.

### 🧠 MedFlow AI Copilot
*   **Clinical Analysis**: Integrated Gemini API (Google AI) for analyzing symptoms and suggesting potential diagnostics.
*   **Confidence Scoring**: Algorithmic match percentages based on historical clinical patterns.
*   **AI Recommendations**: Instant suggestions for medicines and clinical focus areas for providers.

### ⚙️ Workflow Automation
*   **Role-Based Access**: Specialized dashboards for Patients, Doctors, Department Staff, and Administrators.
*   **Department-Sync**: Multi-stage approval workflows (Cardiology, Neurology, Pediatrics, etc.) with robust department validation.
*   **Kanban Progression**: Real-time tracking of requests as they move through hospital departments.

### 💎 Premium User Experience
*   **Glassmorphism UI**: High-fidelity dark theme with animated glowing KPI cards and smooth transitions.
*   **Interactive 3D Visuals**: Spline-powered interactive landing page with WebGL stability and error handling.
*   **Performance Optimized**: Route-level code splitting (`React.lazy`) and manual vendor chunking for lightning-fast load times.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Framer Motion, Tailwind CSS, Lucide React, Spline |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose ORM) |
| **Authentication** | JWT (JSON Web Tokens), bcrypt.js |
| **AI Layer** | Google Gemini API integration |
| **Deployment** | (Configured for standard Node environments) |

---

## 📋 Prerequisites

- **Node.js**: v18 or later
- **MongoDB**: A running instance (local or Atlas)
- **API Keys**: Google Gemini API key

---

## ⚡ Quick Start

### 1. Clone & Setup
```bash
git clone <repository-url>
cd TetherX-final
```

### 2. Backend Configuration
Navigate to `backend/` and create a `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/medflow
JWT_SECRET=your_super_secret_jwt_key
GEMINI_API_KEY=your_google_gemini_api_key
```

### 3. Install Dependencies
```bash
# In Root
cd backend && npm install
cd ../frontend && npm install
```

### 4. Running the Dev Servers
```bash
# In Backend
npm run dev

# In Frontend
npm run dev
```

---

## 📂 Project Structure

```text
TetherX-final/
├── backend/
│   ├── controllers/      # Workflow, Request, and Auth logic
│   ├── models/           # Mongoose schemas (User, Request, WorkflowTemplate)
│   ├── routes/           # Express API endpoints
│   ├── middleware/       # Auth guard & validation
│   └── seedWorkflows.js  # Utility to seed initial templates
├── frontend/
│   ├── src/
│   │   ├── pages/        # Dynamic views (Cases, Dashboard, Login)
│   │   ├── components/   # Reusable UI (Navbar, AI Assistant)
│   │   ├── services/     # Axios API integration
│   │   └── App.jsx       # Route definitions with code-splitting
```

---

## 🧪 Seeding Workflow Templates

To pre-populate the system with hospital-specific workflow templates (e.g., General Medicine, Cardiology):

```bash
cd backend
node seedWorkflows.js
```

---

## 🚀 Deployment & Build

To generate the production-ready optimized bundle:

```bash
cd frontend
npm run build
```
*Note: The project is configured with manual chunking to isolate large vendors like Three.js and Spline for better cache efficiency.*

---

## 🛡️ Security
*   **XSS Protection**: Data sanitization on all input fields.
*   **Auth Guards**: Middleware-level verification for doctor and admin-only routes.
*   **JWT Revocation**: Secure token management and password hashing (bcrypt).

---

## 🤝 Contributing
1. Fork the project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

*Built with ❤️ for Modern Healthcare Systems.*
