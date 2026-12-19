# Evidentra AI

### AI-Powered Document-Based Eligibility Decision Intelligence

Evidentra AI is an intelligent document analysis platform that evaluates eligibility decisions using uploaded documents and predefined policies.

It uses AI to extract relevant information from documents, identify missing information, and support evidence-based eligibility decisions.

## Features

- **User Authentication:** Secure signup and login.
- **Document Analysis:** Upload PDF documents for analysis.
- **AI-Powered Extraction:** Extract relevant information using Google Gemini.
- **Eligibility Evaluation:** Determine whether a candidate is eligible, ineligible, or has insufficient information.
- **Evidence-Based Decisions:** Support decisions with relevant document references.
- **Conflict Detection:** Identify conflicting information across documents.
- **Missing Information Detection:** Highlight information required to make a decision.
- **Case Management:** Create, view, and manage analysis cases.
- **Dashboard:** View cases and analysis information.
- **Dark and Light Mode:** Switch between themes.

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- PDF Parse

### AI Integration
- Google Gemini API

### Authentication
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

```text
Evidentra-AI/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── .gitignore
├── README.md
└── PROMPTS.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Evidentra-AI
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
JWT_SECRET=your_long_random_secret
```

Start the backend:

```bash
npm run dev
```

If your backend does not have a dev script, use:

```bash
node server.js
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## How It Works

1. Register or log in to your account.
2. Create a new analysis case.
3. Enter the case ID and eligibility question.
4. Upload the relevant PDF documents.
5. The AI extracts information from the uploaded documents.
6. The decision engine evaluates the extracted information against the eligibility criteria.
7. The system displays the final decision with reasoning and supporting evidence.

## Decision Categories

| Decision | Description |
|---|---|
| ELIGIBLE | Candidate satisfies the required eligibility criteria. |
| INELIGIBLE | Candidate fails one or more required eligibility criteria. |
| INSUFFICIENT_INFO | Available documents do not provide enough information to make a reliable decision. |

## Testing

The application has been tested with the following scenarios:

| Test Scenario | Expected Result |
|---|---|
| Candidate meets all eligibility criteria | ELIGIBLE |
| Candidate fails minimum CGPA requirement | INELIGIBLE |
| Required backlog information is missing | INSUFFICIENT_INFO |

## Security

- Passwords are hashed before database storage.
- JWT authentication protects private API routes.
- User-specific case and document access is enforced.
- Environment variables are used for sensitive credentials.

## Future Improvements

- Support for additional document formats.
- More advanced evidence verification.
- Improved conflict resolution.
- Exportable analysis reports.
- Advanced analytics and reporting.

## Disclaimer

Evidentra AI is an AI-assisted decision-support platform. Its outputs should be reviewed against the original documents and applicable policies before making final real-world decisions.

## Author

Developed as part of the Klymb Vibecoding Hackathon.