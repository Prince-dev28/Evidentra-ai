# Evidentra AI – AI Usage and Prompt Documentation

## 1. Project Information

**Project Name:** Evidentra AI  
**Tagline:** Every Decision. Every Fact. Every Proof.  
**Hackathon:** Klymb Vibecoding Hackathon  
**Problem Statement:** Problem 1 – Context War

---

## 2. AI Tools Used

During the development of Evidentra AI, different AI tools were used for planning, coding, UI improvements, debugging, and document analysis.

The following tools contributed to the development process:

- **ChatGPT:** Used throughout development for project planning, architecture decisions, frontend and backend implementation, API integration, debugging, problem-solving, and documentation.

- **Claude:** Used specifically to improve the application's UI design, suggest better layouts, refine visual elements, improve spacing, and make the interface look more modern and professional.

- **GitHub Copilot:** Used as a coding assistant during development to identify bugs, suggest code corrections, improve existing implementations, and resolve issues without unnecessarily changing working functionality.

- **Google Gemini API:** Integrated directly into the application to understand uploaded documents, extract relevant information, and generate structured data for the eligibility decision engine.

---

# 3. Development Prompts

The following prompts represent the major instructions used during the development of Evidentra AI. They have been reconstructed and expanded to describe the development process and the requirements communicated to the AI tools.

## Phase 1: Project Planning and Architecture

### Prompt 1 – Project Idea, Architecture and Technology Stack

```text
I'm participating in the Klymb Vibecoding Hackathon, and I want
to build a project for Problem 1, which is called Context War.

I want to develop something called Evidentra AI. The main idea
is to create an AI-powered document-based decision intelligence
platform.

The problem I want to solve is that organizations often have to
make decisions by going through multiple documents. Sometimes
those documents contain outdated policies, conflicting facts,
missing information, or corrections that change the final
decision.

I want my application to accept multiple PDF documents, understand
their contents, identify which information is relevant, and make
a decision based on the available evidence.

For example, imagine a placement eligibility scenario where a
student uploads a placement policy, marksheet, and backlog
certificate. The system should understand the eligibility rules
from the policy and compare them with the student's information.

I don't want the application to simply summarize the documents.
It should actually evaluate the evidence and explain why a
particular decision was made.

I'm planning to use React with Vite for the frontend, Node.js
and Express for the backend, MongoDB for storing application
data, and Google Gemini API for document understanding.

Help me plan the entire project from scratch. Suggest a suitable
architecture, folder structure, development order, important
features, and the responsibilities of each technology.

Keep the implementation realistic because this is a hackathon
project, and I need to complete a working application within
the available time.
```

### Prompt 2 – Understanding the Context War Problem

```text
Before starting the implementation, I want to make sure the
application actually addresses the Context War problem instead
of becoming just another PDF summarization tool.

Think about how an organization would make a decision when
several documents provide different pieces of information.

For example:
- One document might contain an old eligibility policy.
- Another document might contain the final updated policy.
- A marksheet might contain the student's actual CGPA.
- A separate certificate might provide backlog information.
- Some documents might be incomplete or contain conflicting facts.

I want Evidentra AI to understand the relationships between
these documents.

Help me define the important capabilities the system should have.
In particular, explain how it should identify authoritative
documents, prioritize updated information, detect contradictions,
find missing evidence, and justify its final decision.

I also want the final result to be explainable. A user should
be able to understand which documents influenced the decision
rather than receiving only a one-word answer.

Suggest a practical approach that I can implement using my
planned technology stack.
```

### Prompt 3 – Decision Engine Design

```text
I want to design the decision engine for Evidentra AI carefully
because this is the most important part of the application.

The system will receive information extracted from multiple
documents. It should evaluate that information against the
applicable rules and produce a final decision.

I want to support three possible outcomes:

1. ELIGIBLE
2. INELIGIBLE
3. INSUFFICIENT_INFO

There are some important situations the engine needs to handle.

For example, if an organization has uploaded an old draft policy
and a final approved policy, the final approved policy should
take priority.

If a document contains an official correction, the corrected
information should be considered instead of the outdated value.

If a candidate fails a mandatory eligibility condition, the
system should identify that condition and explain why the
candidate is ineligible.

If some required information is missing, the engine should
not simply assume that the candidate meets the requirement.
It should return INSUFFICIENT_INFO.

If two documents contain contradictory information, the system
should identify the conflict and explain which information
requires verification.

Also, every decision should contain supporting evidence IDs
so that the user can trace the reasoning back to the uploaded
documents.

Help me design a deterministic decision engine for these
requirements. I want the actual final eligibility decision
to be generated by application logic rather than allowing an
AI model to make an unsupported decision.
```

---

## Phase 2: Frontend Development

### Prompt 4 – Landing Page Development

```text
I want to start building the frontend of Evidentra AI using
React and Vite.

First, help me create a professional landing page that explains
what the platform does and why it is useful.

I want the website to look like a modern SaaS product rather
than a basic college project.

The landing page should have a navigation bar, a hero section
with the project name and tagline, a short explanation of the
problem, feature sections, a how-it-works section, and a final
call-to-action section.

The project name is Evidentra AI, and the tagline is:

"Every Decision. Every Fact. Every Proof."

Use Lucide React for icons and create a clean layout with
good typography, spacing, and visual hierarchy.

Please make the page responsive so it works properly on
different screen sizes.

Keep the code organized and use separate CSS files where
appropriate. I also want the landing page to match the visual
identity of an AI-powered decision intelligence platform.
```

### Prompt 5 – Dashboard Implementation

```text
Now I want to build the main dashboard that users will see
after logging into Evidentra AI.

The dashboard should make it easy to understand the current
status of the application and navigate between different
sections.

I want a sidebar containing the following sections:

- Overview
- All Cases
- Documents
- Evaluations
- Settings

There should also be a top navigation bar with useful controls,
a profile section, and a theme toggle.

On the overview page, display some important statistics such
as total cases, eligible cases, ineligible cases, and cases
that need more information.

Below the statistics, I want to show recent cases and some
activity information.

Use a professional dashboard layout with cards, icons, subtle
borders, and consistent spacing.

Please maintain the same branding as the landing page.
Avoid making the dashboard unnecessarily complicated. It
should look clean, modern, and easy to understand.

Also, organize the React components properly so that I can
add more functionality later without rewriting the entire
dashboard.
```

### Prompt 6 – Dark Mode and Light Mode

```text
I want to add a proper dark mode and light mode to the entire
Evidentra AI application.

The current interface uses a dark theme, but I also want
users to be able to switch to a light theme whenever they want.

Please implement a theme toggle that changes the appearance
of the entire application.

This should include the landing page, authentication page,
dashboard, sidebar, navigation bar, cards, buttons, input
fields, and other components.

I don't want the theme to change only the background while
leaving text or other elements unreadable.

Use CSS variables wherever possible so that colors can be
managed centrally instead of writing separate styles for
every component.

The selected theme should remain consistent while navigating
between pages.

Please check the existing components before making changes.
I don't want the current design or working functionality
to break while implementing the theme system.
```

### Prompt 7 – Authentication Page UI

```text
I now want to create a proper authentication page for
Evidentra AI.

The application should support both login and signup.

For signup, the user should be able to enter their full name,
email address, and password.

For login, they should enter their email address and password.

I also want a password visibility button so users can see
or hide their password while typing.

Add basic form validation and display useful error messages
when required fields are missing or the entered information
is invalid.

The page should have a modern design that matches the existing
landing page and dashboard.

Please make sure the authentication interface works with
both dark mode and light mode.

Keep the implementation clean and don't hardcode user
information anywhere in the interface.
```

### Prompt 8 – Dynamic User Information

```text
There is one thing I want to improve in the dashboard.

Currently, some user information is displayed using hardcoded
values. I don't want the dashboard to always show the same
person's name or profile initial.

After a user successfully logs in, the application should
display the actual name of that logged-in user.

For example, if someone logs in with the name Prince, the
dashboard greeting should say "Good evening, Prince" instead
of displaying "Admin".

The profile avatar should also automatically display the
first letter of the user's name.

Additionally, show the logged-in user's email address in
the sidebar or profile section.

Use the authenticated user's information returned by the
backend and stored by the frontend.

Please make sure this works for different users and not
just one hardcoded example.
```

---

## Phase 3: Backend Development

### Prompt 9 – Express Backend Setup

```text
Now I want to start building the backend for Evidentra AI.

I'm using Node.js and Express, and I want the backend to
communicate with the React frontend.

Please help me create a proper backend structure with separate
folders for configuration, models, routes, middleware,
and services.

I need to configure Express, CORS, environment variables,
and the MongoDB connection.

The server should also have appropriate error handling
and API routes for authentication, cases, documents,
and document analysis.

I don't want to put all the backend logic inside one large
server file.

Keep the structure simple enough for a hackathon project
but organized enough that I can maintain it later.

Also, make sure the server uses environment variables for
configuration instead of hardcoding API keys or database
credentials.
```

### Prompt 10 – MongoDB Models

```text
I need to store application information in MongoDB.

Please help me create the necessary Mongoose models for
Evidentra AI.

At the moment, I mainly need three models:

1. User
2. Case
3. Document

The User model should store the user's name, email, and
hashed password.

The Case model should contain information about an analysis
case, including its question, decision result, reasoning,
status, and associated user.

The Document model should store document information such
as its document ID, filename, extracted content or relevant
metadata, document type, and associated case.

I want every case and document to be connected to the
appropriate user so that information from different users
doesn't get mixed.

Please define suitable schemas, required fields, references,
and timestamps.

Also, consider email uniqueness and appropriate validation
for the user model.
```

### Prompt 11 – User Authentication APIs

```text
I want to implement the actual authentication functionality
in the Express backend now.

Please create registration and login APIs using Express,
MongoDB, bcryptjs, and JSON Web Tokens.

During registration, the backend should accept the user's
name, email, and password.

Before saving the password, hash it using bcryptjs. Never
store plain-text passwords in MongoDB.

During login, find the user using their email and compare
the entered password with the stored hash.

If the credentials are correct, generate a JWT token and
return the token along with the necessary user information.

Handle situations such as duplicate email addresses,
invalid credentials, missing fields, and server errors.

Please keep the authentication logic separate from the
main server file and use environment variables for
JWT configuration.
```

### Prompt 12 – JWT Authentication and Protected Routes

```text
Now I want to make sure users can only access their own
information after logging in.

Please create JWT authentication middleware that reads
the token from the Authorization header, verifies it,
and identifies the authenticated user.

I want to protect the private API routes so that requests
without a valid token cannot access cases, documents,
or analysis-related information.

There is another important requirement: simply checking
whether a user is logged in is not enough.

Every database query that accesses a user's cases or
documents should also verify ownership.

For example, if User A is logged in, they should not be
able to access User B's cases by changing a case ID in
an API request.

Please implement this carefully and explain how the
middleware should be used across the protected routes.
```

---

## Phase 4: Document Processing and Gemini Integration

### Prompt 13 – PDF Upload and Text Extraction

```text
The next major feature I want to implement is PDF uploading.

Users should be able to upload multiple PDF documents
for a single analysis.

For example, in a placement eligibility case, a user might
upload a placement policy, a student's marksheet, and a
backlog certificate.

I'm using Multer in the Express backend, so please help
me configure file uploads properly.

After receiving the PDFs, I want to extract their text
using pdf-parse so that the extracted content can be
processed by the AI service.

Please handle multiple files, validate the uploaded
file types, and provide useful error messages when
a file is missing, invalid, or cannot be processed.

Also, make sure the uploaded documents are associated
with the correct case and authenticated user.

Keep the implementation compatible with the existing
backend structure instead of introducing unnecessary
new dependencies.
```

### Prompt 14 – Google Gemini API Integration

```text
Now I want to integrate Google Gemini API into Evidentra AI.

The application should use Gemini to understand the
contents of uploaded PDF documents.

The PDF text will already be extracted by the backend.
I want to send that text to Gemini and ask it to identify
the important information required for eligibility analysis.

For each document, the AI should try to identify:

- Document type
- Important facts and values
- Relevant eligibility criteria
- Policy authority or document source
- Whether the document is a draft or final version
- Whether the document contains an official correction
- Conflicting information
- Information that is missing or unclear

For example, if the uploaded document is a marksheet,
the system should identify the student's CGPA.

If the document is a placement policy, it should identify
the minimum CGPA requirement and other eligibility rules.

I want Gemini to return structured JSON rather than
a long natural-language explanation because the backend
will use that information for further processing.

Please also handle API errors, invalid responses, and
cases where the extracted PDF text is incomplete.

Keep the Gemini API key in the backend environment
variables. It should never be exposed in the frontend.
```

### Prompt 15 – Evidence-Based Eligibility Decision Engine

```text
Now I want to connect the extracted information from
Gemini to the actual decision engine.

This is the most important functionality of Evidentra AI.

The decision engine should receive the structured facts
extracted from all uploaded documents and compare them
with the applicable eligibility policy.

I want the engine to consider document authority and
whether information has been updated or corrected.

For example, a final approved policy should take priority
over an older draft. If an official correction changes
a previously published requirement, the corrected value
should be considered.

The engine should evaluate mandatory conditions such
as minimum CGPA and active backlogs.

I also want it to detect missing information. If the
policy requires backlog information but the user has
not uploaded a document that establishes it, the system
should not assume that the student has zero backlogs.

The final result should be one of these:

ELIGIBLE
INELIGIBLE
INSUFFICIENT_INFO

Along with the result, return a clear explanation,
the conditions that were evaluated, any conflicts or
missing information, and the evidence document IDs
used to support the decision.

One important thing: Gemini should help extract and
understand information, but the final decision should
come from deterministic application logic.

Please keep the decision engine separate from the
Gemini service so that both parts can be maintained
and tested independently.
```

### Prompt 16 – Analysis Results and Evidence Presentation

```text
I want the analysis results to be easy for users to
understand.

After the backend finishes analyzing the uploaded
documents, the frontend should display the final
eligibility result.

The result should clearly indicate whether the candidate
is eligible, ineligible, or whether there is insufficient
information to make a decision.

I also want to show the reasoning behind the result.

For example, if a candidate is ineligible because their
CGPA is below the required minimum, display the actual
CGPA and the required CGPA.

If information is missing, explain which document or
fact is needed.

If there is a conflict between documents, show the
conflicting information so the user knows what needs
to be verified.

Also display supporting evidence IDs so users can
trace the decision back to the uploaded documents.

Please connect the results to the existing dashboard
design and make sure the interface handles all three
decision outcomes correctly.
```

---

## Phase 5: Debugging and UI Improvements

### Prompt 17 – Debugging Existing Functionality

```text
I'm facing an issue in the existing Evidentra AI project,
and I want to fix it without breaking the features that
are already working.

Please go through the relevant code carefully and identify
what is actually causing the problem before suggesting
changes.

I don't want a completely rewritten component if the
issue can be fixed with a small modification.

First explain why the problem is happening, then show
me exactly which file needs to be changed and provide
the corrected code.

Please consider how the change might affect other parts
of the application, especially the existing API integration,
authentication, document analysis, and dashboard.

Try to preserve the current project structure and existing
functionality as much as possible.
```

### Prompt 18 – UI and Visual Improvements (Claude-Assisted)

```text
I'm working on the interface of Evidentra AI, and I want
to improve its overall visual quality.

The functionality is already being developed, so my main
focus right now is making the application look more like
a polished and professional SaaS product.

Please review the existing interface and suggest improvements
instead of completely changing the application's identity.

I want to improve the visual consistency across the landing
page, authentication screen, and dashboard.

Pay particular attention to spacing, alignment, typography,
color combinations, card designs, buttons, navigation,
and the overall visual hierarchy.

The interface should feel modern and clean without becoming
too flashy or unnecessarily complicated.

Also, make sure the design works properly in both dark
and light themes.

I want the final result to look professional enough for
a hackathon presentation and a live product demonstration.

Please maintain the existing branding and avoid removing
any functionality while improving the design.
```

### Prompt 19 – GitHub Copilot-Assisted Bug Fixing

```text
I'm working on the Evidentra AI codebase and have encountered
some bugs that need to be fixed.

Please inspect the existing implementation and help identify
the exact reason behind the issue.

I want to understand the problem rather than just replacing
the entire component with new code.

Check the relevant functions, imports, component logic,
API calls, and any dependencies involved in the error.

If you find an issue, suggest the smallest reliable correction
that solves it while preserving the existing behavior.

Please also check whether the proposed change could introduce
another problem in a related component or feature.

Avoid unnecessary refactoring, don't remove working code,
and keep the existing naming conventions and project structure.

After making the correction, help verify that the affected
functionality still works as expected.
```

### Prompt 20 – Authentication Integration with Frontend

```text
Now I want to connect the authentication interface
to the backend APIs.

The login and signup forms are already present in the
React frontend, and the backend authentication endpoints
have been implemented.

Please connect both forms to the correct API endpoints.

When a user signs up successfully, the application should
handle the response properly.

When a user logs in successfully, store the JWT token
and authenticated user information so that the dashboard
can use them.

Protected API requests should include the JWT token in
the Authorization header.

I also want the application to handle invalid credentials,
duplicate email addresses, and network errors with
appropriate messages.

After successful login, take the user to the dashboard.

Please make sure the authentication flow works with
the existing landing page, dashboard, and theme system.
```

---

## Phase 6: Testing and Verification

### Prompt 21 – Testing Different Eligibility Scenarios

```text
I want to test the eligibility decision engine using
realistic placement eligibility scenarios.

Please help me create test cases that cover different
situations instead of testing only one successful candidate.

For example:

Scenario 1:
A candidate has a CGPA of 7.2, the placement policy
requires a minimum CGPA of 7.0, and the backlog
certificate confirms zero active backlogs.

Expected result: ELIGIBLE.

Scenario 2:
A candidate has a CGPA of 6.5, while the minimum
required CGPA is 7.0. The backlog requirement is met.

Expected result: INELIGIBLE.

Scenario 3:
A candidate has a CGPA of 8.2, but there is no document
confirming their backlog status, even though the policy
requires that information.

Expected result: INSUFFICIENT_INFO.

Also consider situations where two documents contain
conflicting information or where an old policy and a
final policy have different eligibility requirements.

For every scenario, verify the final result and whether
the reasoning and supporting evidence are correct.

I want to make sure the application does not incorrectly
mark someone as eligible when required information
is missing.
```

### Prompt 22 – Authentication and Security Testing

```text
Before considering Evidentra AI ready for deployment,
I want to verify the basic security of the application.

Please review the authentication and data access logic.

Check whether passwords are hashed before being stored,
whether JWT tokens are verified correctly, and whether
protected API routes reject requests without valid tokens.

Also verify that one user cannot access another user's
cases or uploaded documents by modifying IDs in API
requests.

Check whether API keys, database credentials, and JWT
secrets are stored in environment variables instead of
being exposed in the frontend or committed to GitHub.

Look for obvious security problems in file uploads,
authentication, and API access.

Please explain any issues you find and suggest practical
fixes without unnecessarily changing working functionality.
```

---

## Phase 7: Deployment and GitHub Preparation

### Prompt 23 – GitHub Repository Preparation

```text
I'm preparing Evidentra AI for submission and want to
make the GitHub repository clean and professional.

Please help me organize the project before making the
repository public.

The project has separate frontend and backend folders,
and I want the README.md to explain the application,
its main features, technology stack, architecture,
installation steps, and how to run it locally.

I also want a PROMPTS.md file documenting the AI tools
and major development prompts used during the project.

Please help me create a suitable .gitignore file so that
node_modules, environment files, build output, and other
unnecessary files are not committed.

Make sure the project does not expose API keys, database
credentials, passwords, or other sensitive configuration.

I want someone visiting the repository to understand
what the project does and how to run it without needing
to ask me for basic setup instructions.
```

### Prompt 24 – Production Deployment

```text
I have completed the main functionality of Evidentra AI
and now want to deploy the application so that it can
be accessed through a public URL.

The frontend is built with React and Vite, the backend
uses Node.js and Express, and MongoDB Atlas is used
for database storage.

I want to deploy the frontend on Vercel and the backend
on Render.

Please guide me through the deployment process, including
the correct root directories, build commands, start
commands, and required environment variables.

The frontend should communicate with the deployed backend
using the production API URL rather than localhost.

Also explain how to configure CORS and make sure the
backend can connect to MongoDB Atlas and Google Gemini API.

After deployment, I want to verify that registration,
login, dashboard navigation, PDF uploads, document
analysis, and eligibility decisions work correctly.

Please help me identify production-specific problems
without changing the working local implementation
unnecessarily.
```

---

# 4. Role of AI in the Application

Evidentra AI uses AI in two different ways:

### A. AI-Assisted Development

Different AI tools supported the development process:

- ChatGPT helped with planning, architecture, implementation guidance, debugging, and documentation.
- Claude helped improve the application's UI and visual design.
- GitHub Copilot assisted with code suggestions and bug fixes.

### B. AI-Powered Application Functionality

Google Gemini API is integrated into the actual application.

Its responsibility is to understand uploaded documents and extract structured information relevant to eligibility decisions.

The application's decision engine then processes the extracted information against the applicable eligibility rules.

The final decision is generated using deterministic application logic rather than relying entirely on an AI-generated conclusion.

---

# 5. Human Contribution

The developer was actively involved throughout the development process.

The major contributions included:

- Identifying the problem and selecting the Evidentra AI project idea.
- Understanding the Klymb Vibecoding Hackathon problem statement.
- Planning the project architecture and selecting the technology stack.
- Designing the application workflow and eligibility evaluation process.
- Developing and integrating the React frontend.
- Implementing the Node.js and Express backend.
- Configuring MongoDB Atlas and database models.
- Integrating Google Gemini API for document understanding.
- Implementing the evidence-based eligibility decision engine.
- Developing authentication and protected API routes.
- Reviewing, modifying, and integrating AI-assisted code.
- Using Claude to improve the visual design and user interface.
- Using GitHub Copilot to identify and fix bugs.
- Testing different candidate eligibility scenarios.
- Verifying application functionality and handling errors.
- Preparing the GitHub repository and project documentation.
- Deploying the application for public access.

---

# 6. Transparency Statement

AI tools were used as development assistants during the creation of Evidentra AI and also as part of the application's document analysis functionality.

ChatGPT supported project planning, coding guidance, debugging, and documentation. Claude was used to improve the application's UI design and visual presentation. GitHub Copilot assisted with code suggestions and bug fixing.

Google Gemini API is integrated into the application to understand uploaded documents and extract relevant information.

The final eligibility decision is generated by the application's decision engine using the extracted information and applicable eligibility rules.

The developer was responsible for defining the project requirements, reviewing and integrating AI-assisted implementations, modifying the code, testing the application, and verifying the final functionality.

**Note:** The prompts in this document are reconstructed and expanded summaries of the development instructions. They represent the major tasks performed during development and are not intended to be a verbatim transcript of every AI conversation.