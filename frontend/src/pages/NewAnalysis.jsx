import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  UploadCloud,
  FileText,
  X,
  Plus,
  Sparkles,
  ShieldCheck,
  ShieldX,
  Trash2,
  FileCheck2,
  CheckCircle2,
  AlertTriangle,
  Info,
  RotateCcw,
  Wand2,
  ScanSearch
} from "lucide-react";

import "./NewAnalysis.css";

// Backend API (same base URL logic as App.jsx)
const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const MAX_FILES = 30;

// Steps shown while the backend is working
const ANALYSIS_STAGES = [
  { label: "Reading documents", hint: "Extracting text from your PDF and TXT files" },
  { label: "Cross-checking evidence", hint: "Matching records against the policy" },
  { label: "Detecting conflicts", hint: "Looking for contradictions and gaps" },
  { label: "Drafting your verdict", hint: "Writing an explainable decision" }
];

const VERDICTS = {
  eligible: {
    kind: "eligible",
    Icon: ShieldCheck,
    word: "Eligible",
    color: "var(--success)",
    description: "The available evidence satisfies the eligibility requirements."
  },
  ineligible: {
    kind: "ineligible",
    Icon: ShieldX,
    word: "Ineligible",
    color: "var(--danger)",
    description:
      "The available evidence shows that the eligibility requirements are not satisfied."
  },
  review: {
    kind: "review",
    Icon: AlertTriangle,
    word: "Needs Review",
    color: "var(--warning)",
    description: "The available evidence is incomplete or conflicting."
  }
};

// Same verdict seal used on the dashboard's case details page
function VerdictSeal({ verdict, evidence, conflicts, gaps }) {
  const { Icon, word, color } = verdict;

  return (
    <div
      className="ev-verdict"
      style={{ "--v": color }}
      role="status"
      aria-label={`Verdict: ${word}`}
    >
      <div className="ev-verdict-ring" aria-hidden="true">
        <div className="ev-verdict-core">
          <Icon size={30} strokeWidth={2} />
        </div>
      </div>

      <div className="ev-verdict-body">
        <span className="ev-verdict-label">FINAL VERDICT</span>
        <span className="ev-verdict-word">{word}</span>

        <div className="ev-verdict-stats">
          <span>
            <b>{evidence}</b> evidence
          </span>
          <span>
            <b>{conflicts}</b> conflicts
          </span>
          <span>
            <b>{gaps}</b> gaps
          </span>
        </div>
      </div>
    </div>
  );
}

function NewAnalysis({ onBack, onAuthExpired, theme = "dark" }) {
  const fileInputRef = useRef(null);

  const [caseId, setCaseId] = useState("");
  const [question, setQuestion] = useState("");
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [stage, setStage] = useState(0);

  // Move through the "analyzing" stages while the request is running
  useEffect(() => {
    if (!isSubmitting) {
      setStage(0);
      return undefined;
    }

    const timer = setInterval(() => {
      setStage((current) => Math.min(current + 1, ANALYSIS_STAGES.length - 1));
    }, 2600);

    return () => clearInterval(timer);
  }, [isSubmitting]);

  // Show the analyzing popup as a native modal dialog. It lives in the browser's
  // top layer, so it is always centered on the screen, whatever wraps this page.
  const scanDialogRef = useRef(null);

  useEffect(() => {
    const dialog = scanDialogRef.current;
    if (isSubmitting && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [isSubmitting]);

  // Handle file selection (also used by drag & drop)
  const handleFiles = (event) => {
    const selectedFiles = Array.from(event.target.files || []);

    const validFiles = selectedFiles.filter((file) => {
      const extension = file.name.split(".").pop().toLowerCase();
      return ["pdf", "txt"].includes(extension);
    });

    if (validFiles.length !== selectedFiles.length) {
      setError("Only PDF and TXT files are supported.");
    } else {
      setError("");
    }

    if (files.length + validFiles.length > MAX_FILES) {
      setError(`You can upload a maximum of ${MAX_FILES} documents.`);
      event.target.value = "";
      return;
    }

    setFiles((previous) => [
      ...previous,
      ...validFiles.map((file, index) => ({
        id: `D${previous.length + index + 1}`,
        file,
        name: file.name,
        size: file.size
      }))
    ]);

    event.target.value = "";
  };

  // Remove an uploaded document (IDs are re-numbered D1, D2, ...)
  const removeFile = (id) => {
    setFiles((previous) =>
      previous
        .filter((file) => file.id !== id)
        .map((file, index) => ({
          ...file,
          id: `D${index + 1}`
        }))
    );
  };

  const formatSize = (bytes) => {
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  const getExtension = (name) => name.split(".").pop().toUpperCase();

  const generateCaseId = () => {
    const suffix = String(Math.floor(100 + Math.random() * 900));
    setCaseId(`CASE-${new Date().getFullYear()}-${suffix}`);
  };

  // Get decision result from different possible API response structures
  const getAnalysisResult = (data) => {
    return (
      data?.evidenceAnalysis?.finalDecision ||
      data?.case?.evidenceAnalysis?.finalDecision ||
      data?.updatedCase?.evidenceAnalysis?.finalDecision ||
      data?.result?.finalDecision ||
      data?.finalDecision ||
      data?.analysis?.finalDecision ||
      data?.evidenceAnalysis ||
      data?.result ||
      data?.case?.finalDecision ||
      null
    );
  };

  // Submit case to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setResult(null);

    if (!caseId.trim()) {
      setError("Please enter a Case ID.");
      return;
    }

    if (!question.trim()) {
      setError("Please enter your question.");
      return;
    }

    if (files.length === 0) {
      setError("Please upload at least one document.");
      return;
    }

    const formData = new FormData();

    formData.append("caseId", caseId);
    formData.append("question", question);

    files.forEach((item) => {
      formData.append("documents", item.file);
    });

    try {
      setIsSubmitting(true);

      const token = sessionStorage.getItem("evidentra-token");

      const response = await fetch(`${API_URL}/api/analyze`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        body: formData
      });

      const data = await response.json();

      if (response.status === 401) {
        onAuthExpired();
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Document upload failed.");
      }

      const analysisResult = getAnalysisResult(data);

      if (!analysisResult?.decision) {
        console.error("Unable to find decision in API response:", data);

        throw new Error(
          "Analysis completed, but the decision was not found in the API response. Check your backend response structure."
        );
      }

      setResult(analysisResult);
    } catch (err) {
      console.error("Analysis error:", err);
      setError(err.message || "Unable to connect to the backend.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Start a new analysis
  const handleNewAnalysis = () => {
    setResult(null);
    setCaseId("");
    setQuestion("");
    setFiles([]);
    setError("");
  };

  // ==========================================
  // SHARED HEADER
  // ==========================================
  const renderHeader = () => (
    <header className="analysis-header na-header">
      <button type="button" className="back-button na-ghost-btn" onClick={onBack}>
        <ArrowLeft size={18} />
        Back to Dashboard
      </button>

      <div className="analysis-brand">
        <img
          className="analysis-brand-image"
          src={theme === "light"
            ? "/images/evidentra-wordmark-light.png"
            : "/images/evidentra-wordmark.png"}
          alt="Evidentra Decision Intelligence"
        />
      </div>

      <span className="secure-label na-secure">
        <ShieldCheck size={15} />
        Secure Workspace
      </span>
    </header>
  );

  // ==========================================
  // RESULTS PAGE
  // ==========================================
  if (result) {
    const verdict = VERDICTS[result.decision] || VERDICTS.review;

    const evidenceIds = result.evidenceDocumentIds || [];
    const conflicts = result.conflicts || [];
    const missingInformation = result.missingInformation || [];

    return (
      <div className="analysis-page na-enter">
        {renderHeader()}

        <main className="analysis-container results-container na-container">
          <div className="analysis-heading na-heading">
            <div className="analysis-badge na-badge">
              <Sparkles size={14} />
              Analysis completed
            </div>

            <h1>Analysis Results</h1>

            <p>
              Evidentra AI has analyzed your documents and generated an
              evidence-based decision.
            </p>
          </div>

          {/* CASE INFORMATION */}
          <div className="result-case-info na-case-grid">
            <div>
              <span>Case ID</span>
              <h3 className="na-case-id">{caseId}</h3>
            </div>

            <div>
              <span>Documents analyzed</span>
              <h3>{files.length}</h3>
            </div>

            <div>
              <span>Status</span>
              <h3 className="completed-status">Completed</h3>
            </div>
          </div>

          {/* FINAL VERDICT */}
          <section
            className="na-card na-verdict-card"
            style={{ "--v": verdict.color }}
          >
            <VerdictSeal
              verdict={verdict}
              evidence={evidenceIds.length}
              conflicts={conflicts.length}
              gaps={missingInformation.length}
            />

            <div className="na-verdict-note">
              <span className="na-eyebrow">Your question</span>
              <p className="na-verdict-question">{question}</p>
              <p className="na-verdict-desc">{verdict.description}</p>
            </div>
          </section>

          {/* REASONING */}
          <section className="result-section na-card">
            <div className="result-section-heading na-section-heading">
              <div className="result-section-icon na-icon-badge">
                <Sparkles size={19} />
              </div>
              <div className="na-section-text">
                <h2>AI Reasoning</h2>
                <p>Why this decision was generated</p>
              </div>
            </div>

            <div className="reasoning-box">
              {result.reasoning || "No reasoning was provided."}
            </div>
          </section>

          {/* EVIDENCE */}
          <section className="result-section na-card">
            <div className="result-section-heading na-section-heading">
              <div className="result-section-icon na-icon-badge">
                <FileCheck2 size={19} />
              </div>
              <div className="na-section-text">
                <h2>Supporting Evidence</h2>
                <p>Documents used to support the decision</p>
              </div>
              <span className="evidence-count na-pill">
                {evidenceIds.length} Documents
              </span>
            </div>

            {evidenceIds.length > 0 ? (
              <div className="evidence-list">
                {evidenceIds.map((id) => {
                  const document = files.find((file) => file.id === id);

                  return (
                    <div className="evidence-item na-file-row" key={id}>
                      <div className="evidence-file-icon">
                        <FileText size={21} />
                      </div>

                      <div className="evidence-file-details">
                        <h4>{document?.name || `Document ${id}`}</h4>
                        <p>Evidence ID: {id}</p>
                      </div>

                      <span className="evidence-verified na-file-badge">
                        <CheckCircle2 size={14} />
                        Selected
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="result-empty">
                No supporting evidence documents were selected.
              </div>
            )}
          </section>

          {/* CONFLICTS */}
          <section className="result-section na-card">
            <div className="result-section-heading na-section-heading">
              <div className="result-section-icon na-icon-badge">
                <AlertTriangle size={19} />
              </div>
              <div className="na-section-text">
                <h2>Detected Conflicts</h2>
                <p>Contradictions found during analysis</p>
              </div>
              <span className="evidence-count na-pill">
                {conflicts.length} Conflicts
              </span>
            </div>

            {conflicts.length > 0 ? (
              <div className="result-alert-list">
                {conflicts.map((conflict, index) => (
                  <div className="result-alert conflict-alert" key={index}>
                    <AlertTriangle size={18} />
                    <span>
                      {typeof conflict === "string"
                        ? conflict
                        : conflict.explanation || JSON.stringify(conflict)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="result-success">
                <CheckCircle2 size={19} />
                No conflicts detected between the analyzed records.
              </div>
            )}
          </section>

          {/* MISSING INFORMATION */}
          <section className="result-section na-card">
            <div className="result-section-heading na-section-heading">
              <div className="result-section-icon na-icon-badge">
                <Info size={19} />
              </div>
              <div className="na-section-text">
                <h2>Missing Information</h2>
                <p>Information required for a complete decision</p>
              </div>
              <span className="evidence-count na-pill">
                {missingInformation.length} Missing
              </span>
            </div>

            {missingInformation.length > 0 ? (
              <div className="result-alert-list">
                {missingInformation.map((item, index) => (
                  <div className="result-alert missing-alert" key={index}>
                    <Info size={18} />
                    <span>{typeof item === "string" ? item : JSON.stringify(item)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="result-success">
                <CheckCircle2 size={19} />
                All required information is available.
              </div>
            )}
          </section>

          {/* FOOTER ACTIONS */}
          <div className="results-footer">
            <button
              type="button"
              className="result-back-button na-ghost-btn"
              onClick={onBack}
            >
              <ArrowLeft size={17} />
              Back to Dashboard
            </button>

            <button
              type="button"
              className="result-new-button na-submit-btn"
              onClick={handleNewAnalysis}
            >
              <RotateCcw size={17} />
              New Analysis
            </button>
          </div>
        </main>
      </div>
    );
  }

  // ==========================================
  // NEW ANALYSIS FORM
  // ==========================================
  const caseInfoDone = Boolean(caseId.trim() && question.trim());
  const documentsDone = files.length > 0;

  const steps = [
    { label: "Case details", done: caseInfoDone },
    { label: "Evidence", done: documentsDone },
    { label: "Verdict", done: false }
  ];

  const activeStep = steps.findIndex((step) => !step.done);

  return (
    <div className="analysis-page na-enter">
      {renderHeader()}

      <main className="analysis-container na-container">
        <div className="analysis-heading na-heading">
          <div className="analysis-badge na-badge">
            <Sparkles size={14} />
            AI-powered analysis
          </div>

          <h1>Create New Analysis</h1>

          <p>
            Submit a case, provide your question and upload supporting documents.
            Evidentra will analyze the evidence and generate an explainable
            decision.
          </p>
        </div>

        {/* PROGRESS */}
        <ol className="na-steps" aria-label="Analysis progress">
          {steps.map((step, index) => (
            <li
              key={step.label}
              className={`na-step ${step.done ? "done" : ""} ${
                index === activeStep ? "active" : ""
              }`}
            >
              <span className="na-step-dot">
                {step.done ? <CheckCircle2 size={16} /> : index + 1}
              </span>
              <span className="na-step-label">{step.label}</span>
            </li>
          ))}
        </ol>

        <form onSubmit={handleSubmit}>
          {/* CASE INFORMATION */}
          <section className="analysis-card na-card">
            <div className="section-heading na-section-heading">
              <div className="section-number na-icon-badge">01</div>
              <div className="na-section-text">
                <h2>Case Information</h2>
                <p>Provide the basic details of your case.</p>
              </div>
            </div>

            <div className="form-group">
              <div className="na-label-row">
                <label htmlFor="caseId">Case ID</label>

                <button
                  type="button"
                  className="na-link-btn"
                  onClick={generateCaseId}
                >
                  <Wand2 size={14} />
                  Generate ID
                </button>
              </div>

              <input
                id="caseId"
                className="na-input"
                type="text"
                placeholder="Example: CASE-2026-001"
                value={caseId}
                onChange={(e) => setCaseId(e.target.value)}
              />

              <small>Enter a unique identifier for this case.</small>
            </div>

            <div className="form-group">
              <label htmlFor="question">Your Question</label>

              <textarea
                id="question"
                className="na-input"
                rows="4"
                placeholder="Example: Is Asha eligible for the Nexa placement drive based on the official placement policy and student records?"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />

              <small>
                Be specific. Clearly mention what decision needs to be made.
              </small>
            </div>
          </section>

          {/* DOCUMENT UPLOAD */}
          <section className="analysis-card na-card">
            <div className="section-heading na-section-heading">
              <div className="section-number na-icon-badge">02</div>
              <div className="na-section-text">
                <h2>Upload Documents</h2>
                <p>
                  Upload policies, student records, corrections and supporting
                  evidence.
                </p>
              </div>
            </div>

            <div
              className={`upload-zone na-upload-zone ${isDragging ? "is-dragging" : ""}`}
              role="button"
              tabIndex={0}
              aria-label="Upload documents"
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);

                handleFiles({
                  target: {
                    files: Array.from(e.dataTransfer.files),
                    value: ""
                  }
                });
              }}
            >
              <div className="upload-icon na-upload-icon">
                <UploadCloud size={30} />
              </div>

              <h3>{isDragging ? "Release to add files" : "Drop your documents here"}</h3>

              <p>or click to browse files from your computer</p>

              <button
                type="button"
                className="browse-button na-submit-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
              >
                <Plus size={16} />
                Browse Documents
              </button>

              <span className="upload-info">
                PDF and TXT files · Maximum {MAX_FILES} documents
              </span>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt"
                multiple
                hidden
                onChange={handleFiles}
              />
            </div>

            {/* UPLOADED FILES */}
            <div className="document-list-header">
              <div>
                <h3>Uploaded Documents</h3>
                <p>
                  {files.length} of {MAX_FILES} documents added
                </p>
              </div>

              <span className="document-count na-pill">
                {files.length}/{MAX_FILES}
              </span>
            </div>

            <div className="document-progress">
              <div style={{ width: `${(files.length / MAX_FILES) * 100}%` }} />
            </div>

            {files.length > 0 ? (
              <div className="uploaded-files">
                {files.map((item) => (
                  <div className="uploaded-file na-file-row" key={item.id}>
                    <div className="file-icon">
                      <FileText size={20} />
                    </div>

                    <div className="file-details">
                      <h4>{item.name}</h4>
                      <p>
                        {item.id} · {formatSize(item.size)}
                      </p>
                    </div>

                    <span className="na-ext-tag">{getExtension(item.name)}</span>

                    <button
                      type="button"
                      className="remove-file"
                      onClick={() => removeFile(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-documents">
                <FileText size={25} />
                <p>No documents uploaded yet.</p>
              </div>
            )}
          </section>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="analysis-error na-enter" role="alert">
              <X size={17} />
              {error}
            </div>
          )}

          {/* FOOTER */}
          <div className="analysis-footer na-footer-bar">
            <div className="footer-security">
              <ShieldCheck size={19} />
              <span>Your documents will be processed for evidence-based analysis.</span>
            </div>

            <button
              type="submit"
              className="analyze-button na-submit-btn"
              disabled={isSubmitting}
            >
              <Sparkles size={18} />
              {isSubmitting ? "Analyzing Documents..." : "Start Analysis"}
            </button>
          </div>
        </form>
      </main>

      {/* ANALYZING OVERLAY */}
      {isSubmitting && (
        <dialog
          ref={scanDialogRef}
          className="na-scan-overlay"
          aria-live="polite"
          aria-label="Analyzing documents"
          onCancel={(e) => e.preventDefault()}
        >
          <div className="na-scan-card">
            <div className="na-scan-visual" aria-hidden="true">
              <ScanSearch size={34} />
              <span className="na-scan-line" />
            </div>

            <h2>Analyzing {files.length} {files.length === 1 ? "document" : "documents"}</h2>
            <p className="na-scan-sub">
              This usually takes a few seconds. Please keep this page open.
            </p>

            <ol className="na-scan-stages">
              {ANALYSIS_STAGES.map((item, index) => (
                <li
                  key={item.label}
                  className={
                    index < stage ? "done" : index === stage ? "active" : ""
                  }
                >
                  <span className="na-scan-dot">
                    {index < stage ? <CheckCircle2 size={15} /> : null}
                  </span>
                  <span>
                    <b>{item.label}</b>
                    <small>{item.hint}</small>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </dialog>
      )}
    </div>
  );
}

export default NewAnalysis;