# Evidentra AI – AI Usage and Prompt Documentation

## 1. Project Information

**Project Name:** Evidentra AI  
**Tagline:** Every Decision. Every Fact. Every Proof.  
**Hackathon:** Klymb Vibecoding Hackathon  
**Problem Statement:** Problem 1 – Context War

## 2. AI Tools Used

The following AI tools were used during development:

- **ChatGPT:** Project planning, frontend and backend coding assistance, debugging, application functionality, and documentation.
- **Claude:** UI design improvements, visual refinement, layout suggestions, and interface enhancement.
- **Google Gemini API:** AI-powered document information extraction and analysis within the application.

## 3. Development Prompts

The following prompts represent the main instructions used during project development. Their wording has been reconstructed to summarize the development conversations.

### Phase 1: Project Planning and Architecture

**Prompt 1 – Project Architecture**
```text
I am participating in a 48-hour hackathon.

Help me build an AI-powered document-based decision
intelligence platform called Evidentra AI.

The platform should analyze multiple documents,
understand eligibility policies, identify conflicting
information, detect missing evidence, and generate
evidence-based decisions.

Suggest a suitable technology stack, project architecture,
folder structure, and development roadmap.
```

**Prompt 2 – Decision Engine Requirements**
```text
Help design a decision engine that evaluates eligibility
using multiple uploaded documents.

The system should:

1. Prioritize final policies over draft policies.
2. Respect official corrections over outdated records.
3. Identify conflicting information.
4. Detect missing information.
5. Generate ELIGIBLE, INELIGIBLE, or INSUFFICIENT_INFO.
6. Return supporting evidence document IDs.
7. Avoid using unnecessary evidence.

The decision should be based on the available evidence
and applicable eligibility rules.
```

### Phase 2: Frontend Development

**Prompt 3 – Landing Page**
```text
Create a modern and professional React landing page
for Evidentra AI.

Include:
- Navigation bar
- Hero section
- Project introduction
- Feature cards
- How it works section
- Call-to-action section
- Footer

Use Lucide React icons and professional styling.
Make the design responsive.
```

**Prompt 4 – Dashboard Development**
```text
Build a modern React dashboard for Evidentra AI.

Include a sidebar with:
- Overview
- All Cases
- Documents
- Evaluations
- Settings

Add a top navigation bar, dashboard statistics,
recent cases, and activity information.

Use a clean and professional interface.
```

**Prompt 5 – Dark and Light Themes**
```text
Implement dark mode and light mode throughout
the application.

Add a theme toggle button.

Ensure that the landing page, dashboard, navigation,
cards, buttons, and other components adapt correctly
when the theme changes.
```

**Prompt 6 – Authentication UI**
```text
Create a professional authentication page for
Evidentra AI.

Include:
- Login form
- Signup form
- Name, email, and password fields
- Password visibility toggle
- Form validation
- Login and signup switching

Maintain the application's existing branding
and theme.
```

**Prompt 7 – Dynamic User Information**
```text
After successful login, display the logged-in user's
actual name instead of a hardcoded Admin name.

Show the user's first initial in the profile avatar
and display their email in the sidebar.

Read the authenticated user's information from
localStorage.
```

### Phase 3: Backend Development

**Prompt 8 – Express Backend**
```text
Help create a Node.js and Express backend for
Evidentra AI.

Configure:
- Express server
- CORS
- Environment variables
- MongoDB connection
- API routes
- Error handling

Organize the backend using separate folders
for models, routes, middleware, and services.
```

**Prompt 9 – MongoDB Models**
```text
Create MongoDB models for users, cases, and documents.

Each case should store its case ID, question,
analysis information, and associated user.

Each document should store its document ID,
extracted information, and associated case.

Ensure that cases and documents are associated
with the correct user.
```

**Prompt 10 – User Authentication**
```text
Implement user registration and login using
Express, MongoDB, bcryptjs, and JSON Web Tokens.

Requirements:
- Register users with name, email, and password.
- Hash passwords before storing them.
- Verify passwords during login.
- Generate JWT tokens.
- Return authenticated user information.
- Handle invalid credentials and duplicate emails.
```

**Prompt 11 – Protected API Routes**
```text
Implement JWT authentication middleware.

Protect private API routes so that users must
be authenticated before accessing their data.

Ensure that users can only access their own cases
and documents.

Apply user-specific filtering to database queries.
```

### Phase 4: Document Processing and AI Integration

**Prompt 12 – PDF Upload**
```text
Implement PDF document uploading using Multer
in the Express backend.

Allow users to upload multiple PDF documents
for a single analysis case.

Extract text from uploaded PDFs using pdf-parse.

Handle invalid files, missing uploads, and
document-processing errors.
```

**Prompt 13 – Google Gemini Integration**
```text
Integrate the Google Gemini API into Evidentra AI.

Use Gemini to analyze extracted document text
and identify structured information relevant
to eligibility decisions.

Extract:
- Document type
- Relevant facts
- Eligibility criteria
- Policy authority
- Document status
- Corrections
- Conflicting information

Return structured information that can be
processed by the decision engine.
```

**Prompt 14 – Eligibility Decision Engine**
```text
Develop a decision engine that evaluates
eligibility using extracted document information.

The engine should:
- Compare candidate information with policy criteria.
- Prioritize final official policies.
- Ignore superseded draft policies.
- Identify disqualifying conditions.
- Detect missing information.
- Identify conflicts between documents.
- Return a final eligibility decision.
- Provide reasoning and supporting evidence IDs.

Support three outcomes:
ELIGIBLE
INELIGIBLE
INSUFFICIENT_INFO
```

### Phase 5: Debugging and UI Improvements

**Prompt 15 – Debugging**
```text
Analyze the provided code and identify the cause
of the error.

Explain the problem and provide a corrected solution
without unnecessarily changing existing functionality.

Preserve the existing project structure and
working features.
```

**Prompt 16 – UI Improvements (Claude-assisted)**
```text
Review the existing Evidentra AI interface and
suggest improvements to make the UI more modern,
professional, and visually appealing.

Focus on:
- Consistent spacing and alignment
- Professional color combinations
- Modern card and component designs
- Typography and readability
- Navigation and layout improvements
- Smooth transitions
- Responsive design

Maintain the application's existing branding,
functionality, and overall design consistency.
```

**Prompt 17 – Authentication Integration**
```text
Connect the frontend authentication page
to the backend authentication APIs.

Store the JWT token and authenticated user
information after successful login or signup.

Ensure that protected API requests include
the authentication token.
```

### Phase 6: Testing

**Prompt 18 – Eligibility Testing**
```text
Help test the eligibility decision engine
using different candidate scenarios.

Test:
1. Candidate meets all eligibility requirements.
2. Candidate fails the minimum CGPA requirement.
3. Candidate has missing backlog information.
4. Documents contain conflicting information.

Verify whether the system returns the
appropriate eligibility decision.
```

**Prompt 19 – Security Testing**
```text
Help verify the authentication and data security
of the application.

Check:
- Protected API access.
- Invalid JWT handling.
- Password hashing.
- User-specific case access.
- User-specific document access.
- Environment variable protection.
```

### Phase 7: Documentation and GitHub Preparation

**Prompt 20 – Project Documentation**
```text
Prepare professional GitHub documentation
for Evidentra AI.

Include:
- Project overview
- Features
- Technology stack
- Project structure
- Installation instructions
- Environment variable configuration
- Application workflow
- Testing scenarios
- Security information
- Future improvements
```

**Prompt 21 – GitHub Preparation**
```text
Help prepare the Evidentra AI project
for public GitHub submission.

Create a suitable .gitignore file,
prepare README.md and PROMPTS.md,
and identify sensitive files that must
not be committed.
```

## 4. Role of AI in the Application

Google Gemini API is integrated into Evidentra AI to assist with document understanding and structured information extraction.

The application's decision engine processes the extracted information against the applicable eligibility criteria.

The final decision is generated using the application's decision logic.

## 5. Human Contribution

The developer was responsible for:

- Selecting and defining the project idea.
- Understanding the hackathon problem statement.
- Choosing the technology stack.
- Designing the application workflow.
- Integrating frontend and backend components.
- Configuring MongoDB and Google Gemini API.
- Reviewing and modifying AI-assisted code.
- Using AI tools to improve the application's UI design.
- Running the application and fixing errors.
- Testing different eligibility scenarios.
- Verifying the final application functionality.
- Preparing the GitHub repository.

## 6. Transparency Statement

AI tools were used as development assistants and as part of the application's document analysis functionality.

ChatGPT and Claude assisted with different aspects of development, including coding, debugging, and UI improvements. Google Gemini API powers document information extraction within the application.

The developer reviewed, integrated, modified, and tested the implementation.

The prompts documented above are reconstructed summaries of the development instructions and are not a complete verbatim conversation transcript.