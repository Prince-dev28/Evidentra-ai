import { useState, useEffect, useRef } from "react";
import NewAnalysis from "./pages/NewAnalysis";
import LandingPage from "./pages/Landingpage";
import AuthPage from "./pages/AuthPage";

import {
  LayoutDashboard,
  FileText,
  FolderOpen,
  ChartNoAxesCombined,
  Settings,
  Plus,
  Search,
  ArrowUpRight,
  ShieldCheck,
  ShieldX,
  Clock,
  Activity,
  ChevronRight,
  Sparkles,
  Menu,
  ArrowLeft,
  Eye,
  RefreshCw,
  X,
  AlertTriangle,
  CheckCircle2,
  FileWarning,
  Sun,
  Moon,
  Inbox,
  SearchX,
  LogOut
} from "lucide-react";

import "./App.css";

// Backend API
const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const MOTION_STYLES = `
  @keyframes evFadeUp {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes evPulseRing {
    0% {
      box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.55);
    }
    70% {
      box-shadow: 0 0 0 8px rgba(52, 211, 153, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(52, 211, 153, 0);
    }
  }

  @keyframes evShimmer {
    0% {
      transform: translateX(-120%) skewX(-18deg);
    }
    100% {
      transform: translateX(260%) skewX(-18deg);
    }
  }

  .ev-enter {
    animation: evFadeUp 0.36s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .ev-stat-card {
    position: relative;
    transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.22s ease, box-shadow 0.22s ease;
  }

  .ev-stat-card:hover {
    transform: translateY(-3px);
    border-color: rgba(139, 92, 246, 0.55) !important;
    box-shadow: 0 20px 38px -18px rgba(99, 102, 241, 0.35);
  }

  .ev-primary-btn {
    position: relative;
    overflow: hidden;
    transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
  }

  .ev-primary-btn::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 45%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.28), transparent);
    transform: translateX(-120%) skewX(-18deg);
    pointer-events: none;
  }

  .ev-primary-btn:hover::after {
    animation: evShimmer 1.1s ease-in-out;
  }

  @media (prefers-reduced-motion: reduce) {
    .ev-primary-btn:hover::after,
    .ev-live-dot,
    .ev-enter {
      animation: none !important;
    }
  }

  .ev-primary-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 18px 34px -8px rgba(99, 102, 241, 0.6) !important;
    filter: brightness(1.06);
  }

  .ev-view-btn:hover {
    background: var(--line-strong) !important;
    border-color: rgba(139, 92, 246, 0.6) !important;
    transform: translateY(-1px);
  }

  .ev-live-dot {
    animation: evPulseRing 2.2s infinite;
  }

  .ev-activity-item {
    transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
  }

  .ev-activity-item:hover {
    transform: translateX(3px);
    border-color: rgba(139, 92, 246, 0.36) !important;
    background: var(--bg-card-hover) !important;
  }

  .ev-spin {
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  /* Responsive overrides */
  .ev-dashboard-grid {
    display: grid;
    grid-template-columns: minmax(0, 2.2fr) minmax(300px, 1fr);
    gap: 22px;
    align-items: start;
  }

  .ev-stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 18px;
    margin-bottom: 24px;
  }

  .ev-mobile-menu-btn {
    display: none;
  }

  .ev-search-input {
    width: 165px;
    transition: width 0.2s ease;
  }

  @media (max-width: 1280px) {
    .ev-dashboard-grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @media (max-width: 960px) {
    .ev-mobile-menu-btn {
      display: inline-grid !important;
    }

    .ev-sidebar {
      position: fixed !important;
      left: 0;
      top: 0;
      height: 100dvh !important;
      max-width: 84vw;
      transform: translateX(-100%);
      transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
      box-shadow: 0 24px 60px var(--shadow-color);
    }

    .ev-sidebar.mobile-open {
      transform: translateX(0);
    }

    .ev-topbar {
      padding: 0 16px !important;
      height: auto !important;
      min-height: 64px;
      flex-wrap: wrap;
      padding-top: 10px !important;
      padding-bottom: 10px !important;
    }

    .ev-content {
      padding: 16px !important;
    }

    .ev-hero {
      padding: 20px !important;
      border-radius: 16px !important;
    }

    .ev-hero h1 {
      font-size: 24px !important;
    }

    .ev-hero .ev-primary-btn {
      width: 100%;
      justify-content: center;
    }
  }

  @media (max-width: 640px) {
    .ev-stats-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }

    .ev-breadcrumb-parent {
      display: none;
    }

    .ev-search-wrap {
      flex: 1 1 100%;
      order: 10;
    }

    .ev-search-input {
      width: 100% !important;
    }

    .ev-top-avatar {
      display: none !important;
    }

    .ev-panel-header {
      padding: 16px !important;
    }

    .ev-table-wrap table {
      min-width: 620px;
    }

    .ev-table-wrap .ev-empty {
      width: calc(100vw - 32px);
      min-height: 0;
      padding: 24px 12px;
    }

    .ev-table-wrap .ev-empty p {
      max-width: 100%;
      overflow-wrap: anywhere;
    }
  }

  @media (max-width: 360px) {
    .ev-topbar {
      display: grid !important;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 4px !important;
      min-height: 0 !important;
      padding: 8px !important;
    }

    .ev-topbar .breadcrumb {
      gap: 4px !important;
      width: auto;
    }

    .ev-topbar .breadcrumb strong {
      font-size: 12px !important;
    }

    .ev-topbar .breadcrumb .ev-mobile-menu-btn {
      width: 30px !important;
      height: 30px !important;
    }

    .ev-topbar .top-actions {
      width: auto;
      gap: 4px !important;
      flex-wrap: nowrap !important;
    }

    .ev-topbar .top-actions > .icon-button {
      width: 28px !important;
      height: 28px !important;
      border-radius: 9px !important;
    }

    .ev-topbar.has-search {
      grid-template-columns: minmax(0, 1fr);
      gap: 6px !important;
    }

    .ev-topbar.has-search .top-actions {
      display: grid !important;
      grid-template-columns: minmax(0, 1fr) repeat(3, 28px);
      width: 100%;
      gap: 4px !important;
      justify-content: initial;
    }

    .ev-topbar.has-search .ev-search-wrap {
      grid-column: 1;
      order: 0 !important;
      width: 100%;
      min-width: 0;
      height: 32px;
      padding: 0 8px !important;
    }

    .ev-topbar.has-search .ev-search-input {
      min-width: 0;
    }
  }

  @media (max-width: 420px) {
    .ev-stats-grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

// ==========================================
// SHARED UI: empty state + loading skeleton
// ==========================================
function EmptyState({ icon: Icon = Inbox, title, text, actionLabel, onAction }) {
  return (
    <div className="ev-empty">
      <div className="ev-empty-icon">
        <Icon size={26} />
      </div>
      <h4>{title}</h4>
      {text && <p>{text}</p>}
      {actionLabel && (
        <button type="button" className="ev-empty-btn" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

function LoadingState({ hasData, label = "Loading" }) {
  if (hasData) {
    return <div className="ev-loadbar" role="status" aria-label={label} />;
  }

  return (
    <div className="ev-skeleton-list" role="status" aria-label={label}>
      {[0, 1, 2, 3].map((i) => (
        <div className="ev-skeleton-row" key={i}>
          <span className="ev-skeleton ev-sk-id" />
          <span className="ev-skeleton ev-sk-text" />
          <span className="ev-skeleton ev-sk-pill" />
        </div>
      ))}
    </div>
  );
}

// ==========================================
// VERDICT SEAL — the signature element of Evidentra
// ==========================================
const VERDICT_STYLES = {
  eligible: { Icon: ShieldCheck, color: "var(--success)", word: "Eligible" },
  ineligible: { Icon: ShieldX, color: "var(--danger)", word: "Ineligible" },
  review: { Icon: AlertTriangle, color: "var(--warning)", word: "Needs Review" }
};

function VerdictSeal({ kind = "review", evidence = 0, conflicts = 0, gaps = 0 }) {
  const { Icon, color, word } = VERDICT_STYLES[kind] || VERDICT_STYLES.review;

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

function App() {
  const [currentPage, setCurrentPage] = useState(() =>
    performance.getEntriesByType("navigation")[0]?.type === "reload" &&
      sessionStorage.getItem("evidentra-token")
      ? "overview"
      : "landing"
  );
  const [cases, setCases] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [selectedCase, setSelectedCase] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredRow, setHoveredRow] = useState(null);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [apiStatus, setApiStatus] = useState("checking");
  const [decisionFilter, setDecisionFilter] = useState("all");
  const profileMenuRef = useRef(null);
  const handleAuthSuccess = () => {
  setCurrentPage("overview");
};

  // ==========================================
// THEME MANAGEMENT
// ==========================================

const [theme, setTheme] = useState(() => {
  return localStorage.getItem("evidentra-theme") || "dark";
});

useEffect(() => {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("evidentra-theme", theme);
}, [theme]);

useEffect(() => {
  localStorage.removeItem("evidentra-token");
  localStorage.removeItem("evidentra-user");
}, []);

useEffect(() => {
  if (!profileMenuOpen) return undefined;

  const closeOnOutsideClick = (event) => {
    if (!profileMenuRef.current?.contains(event.target)) {
      setProfileMenuOpen(false);
    }
  };
  const closeOnEscape = (event) => {
    if (event.key === "Escape") setProfileMenuOpen(false);
  };

  document.addEventListener("mousedown", closeOnOutsideClick);
  document.addEventListener("keydown", closeOnEscape);

  return () => {
    document.removeEventListener("mousedown", closeOnOutsideClick);
    document.removeEventListener("keydown", closeOnEscape);
  };
}, [profileMenuOpen]);

// Backend health check for the Settings > System Status panel
useEffect(() => {
  if (currentPage !== "settings") return undefined;

  let cancelled = false;
  setApiStatus("checking");

  fetch(`${API_URL}/`)
    .then(() => {
      if (!cancelled) setApiStatus("online");
    })
    .catch(() => {
      if (!cancelled) setApiStatus("offline");
    });

  return () => {
    cancelled = true;
  };
}, [currentPage]);

const currentUser = (() => {
  try {
    return JSON.parse(
      sessionStorage.getItem("evidentra-user") || "{}"
    );
  } catch {
    return {};
  }
})();

const userName = currentUser.name || "User";
const userEmail = currentUser.email || "";
const userInitial = userName.charAt(0).toUpperCase();

const greeting = (() => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
})();

const toggleTheme = () => {
  setTheme((previousTheme) =>
    previousTheme === "dark" ? "light" : "dark"
  );
};

const clearAuthentication = (page) => {
  sessionStorage.removeItem("evidentra-token");
  sessionStorage.removeItem("evidentra-user");
  localStorage.removeItem("evidentra-token");
  localStorage.removeItem("evidentra-user");
  setCases([]);
  setDocuments([]);
  setSelectedCase(null);
  setSearchQuery("");
  setError("");
  setMobileMenuOpen(false);
  setProfileMenuOpen(false);
  setCurrentPage(page);
};

const handleSessionExpired = () => clearAuthentication("auth");

  // ==========================================
// FETCH ALL CASES
// ==========================================
const fetchCases = async () => {
  try {
    setLoading(true);
    setError("");

    const token = sessionStorage.getItem("evidentra-token");

    const response = await fetch(`${API_URL}/api/cases`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (response.status === 401) {
      handleSessionExpired();
      return;
    }

    if (!response.ok) {
      throw new Error(data.message || "Unable to fetch cases.");
    }

    setCases(data.cases || []);
  } catch (err) {
    console.error("Fetch cases error:", err);
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

// ==========================================
// FETCH ALL DOCUMENTS
// ==========================================
const fetchDocuments = async () => {
  try {
    setLoading(true);
    setError("");

    const token = sessionStorage.getItem("evidentra-token");

    const response = await fetch(`${API_URL}/api/documents`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (response.status === 401) {
      handleSessionExpired();
      return;
    }

    if (!response.ok) {
      throw new Error(data.message || "Unable to fetch documents.");
    }

    setDocuments(data.documents || []);
  } catch (err) {
    console.error("Fetch documents error:", err);
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

  // ==========================================
  // FETCH DATA WHEN PAGE CHANGES
  // ==========================================
  useEffect(() => {
  if (
    currentPage === "overview" ||
    currentPage === "all-cases" ||
    currentPage === "evaluations"
  ) {
    fetchCases();
  }

  if (currentPage === "documents") {
    fetchDocuments();
  }
}, [currentPage]);

  // ==========================================
  // LOCK BODY SCROLL & ESC CLOSE FOR DRAWER
  // ==========================================
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 961px)");
    const closeMenuOnDesktop = (event) => {
      if (event.matches) setMobileMenuOpen(false);
    };

    desktopQuery.addEventListener("change", closeMenuOnDesktop);
    return () => {
      desktopQuery.removeEventListener("change", closeMenuOnDesktop);
    };
  }, []);

  // ==========================================
  // FETCH SINGLE CASE DETAILS
  // ==========================================
  const handleViewCase = async (caseId) => {
  try {
    setLoading(true);
    setError("");

    const token = sessionStorage.getItem("evidentra-token");

    const response = await fetch(
      `${API_URL}/api/cases/${encodeURIComponent(caseId)}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (response.status === 401) {
      handleSessionExpired();
      return;
    }

    if (!response.ok) {
      throw new Error(data.message || "Unable to fetch case details.");
    }

    setSelectedCase(data);
    setCurrentPage("case-details");
    setMobileMenuOpen(false);
  } catch (err) {
    console.error("Case details error:", err);
    setError(err.message || "Unable to fetch case details.");
  } finally {
    setLoading(false);
  }
};

  // ==========================================
  // REFRESH CURRENT PAGE
  // ==========================================
  const handleRefresh = () => {
    if (currentPage === "documents") {
      fetchDocuments();
    } else {
      fetchCases();
    }
  };

  // ==========================================
  // DECISION LABEL
  // ==========================================
  const getDecision = (item) => {
    return (
      item?.decision ||
      item?.evidenceAnalysis?.finalDecision?.decision ||
      "insufficient_info"
    );
  };

  const formatDecision = (decision) => {
    if (decision === "eligible") return "Eligible";
    if (decision === "ineligible") return "Ineligible";
    return "Needs Review";
  };

  const getDecisionClass = (decision) => {
    if (decision === "eligible") return "eligible";
    if (decision === "ineligible") return "ineligible";
    return "review";
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  // ==========================================
  // REAL DASHBOARD STATISTICS
  // ==========================================
  const totalCases = cases.length;

  const eligibleCases = cases.filter(
    (item) => getDecision(item) === "eligible"
  ).length;

  const ineligibleCases = cases.filter(
    (item) => getDecision(item) === "ineligible"
  ).length;

  const reviewCases = cases.filter(
    (item) =>
      getDecision(item) === "insufficient_info" ||
      item.status === "processing" ||
      item.status === "failed"
  ).length;

  const stats = [
    {
      title: "Total Cases",
      value: totalCases,
      icon: FileText,
      accent: "indigo",
      meta: "All tracked records"
    },
    {
      title: "Eligible",
      value: eligibleCases,
      icon: ShieldCheck,
      accent: "emerald",
      meta: totalCases ? `${Math.round((eligibleCases / totalCases) * 100)}% approval` : "0% approval"
    },
    {
      title: "Ineligible",
      value: ineligibleCases,
      icon: ShieldX,
      accent: "rose",
      meta: totalCases ? `${Math.round((ineligibleCases / totalCases) * 100)}% declined` : "0% declined"
    },
    {
      title: "Needs Review",
      value: reviewCases,
      icon: Clock,
      accent: "amber",
      meta: totalCases ? `${Math.round((reviewCases / totalCases) * 100)}% pending` : "0% pending"
    }
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const caseKind = (item) => getDecisionClass(getDecision(item));

  const filteredCases = cases.filter((item) => {
    const matchesQuery =
      !normalizedQuery ||
      item.caseId?.toLowerCase().includes(normalizedQuery) ||
      item.question?.toLowerCase().includes(normalizedQuery) ||
      item.status?.toLowerCase().includes(normalizedQuery);

    const matchesDecision =
      decisionFilter === "all" || caseKind(item) === decisionFilter;

    return matchesQuery && matchesDecision;
  });

  const kindCounts = {
    eligible: cases.filter((item) => caseKind(item) === "eligible").length,
    review: cases.filter((item) => caseKind(item) === "review").length,
    ineligible: cases.filter((item) => caseKind(item) === "ineligible").length
  };

  const clearCaseFilters = () => {
    setSearchQuery("");
    setDecisionFilter("all");
  };

  const filteredDocuments = normalizedQuery
    ? documents.filter(
        (doc) =>
          doc.documentId?.toLowerCase().includes(normalizedQuery) ||
          doc.filename?.toLowerCase().includes(normalizedQuery) ||
          doc.caseId?.toLowerCase().includes(normalizedQuery)
      )
    : documents;

  const navigateTo = (page) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    clearAuthentication("landing");
  };

  // ==========================================
  // THEME TOKENS (REFINED SAPPHIRE + VIOLET)
  // ==========================================
  const styles = {
    shell: {
      display: "flex",
      minHeight: "100dvh",
      width: "100%",
      overflowX: "clip",
      background:
        "var(--shell-bg)",
      color: "var(--text-body)",
      fontFamily:
        "'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    },
    sidebar: {
      width: "276px",
      flexShrink: 0,
      background: "var(--surface-sidebar)",
      backdropFilter: "blur(20px)",
      borderRight: "1px solid var(--line)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "22px 16px",
      position: "sticky",
      top: 0,
      height: "100vh",
      overflowY: "auto",
      zIndex: 45
    },
    backdrop: {
      position: "fixed",
      inset: 0,
      background: "rgba(2, 6, 23, 0.74)",
      backdropFilter: "blur(4px)",
      zIndex: 40
    },
    brandBox: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "6px 8px 18px",
      borderBottom: "1px solid var(--line-soft)"
    },
    navLabel: {
      fontSize: "11.5px",
      fontWeight: 700,
      letterSpacing: "0.12em",
      color: "var(--text-muted)",
      padding: "18px 12px 8px",
      margin: 0
    },
    navItem: (active, hovered) => ({
      width: "100%",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "11px 13px",
      marginBottom: "4px",
      borderRadius: "12px",
      border: active
        ? "1px solid rgba(167, 139, 250, 0.52)"
        : hovered
          ? "1px solid var(--line-strong)"
          : "1px solid transparent",
      background: active
        ? "linear-gradient(135deg, var(--accent-tint-strong), rgba(34, 211, 238, 0.12))"
        : hovered
          ? "var(--bg-card-hover)"
          : "transparent",
      color: active ? "var(--text-primary)" : hovered ? "var(--text-body)" : "var(--text-secondary)",
      fontSize: "14px",
      fontWeight: active ? 600 : 500,
      cursor: "pointer",
      textAlign: "left",
      transform: hovered && !active ? "translateX(2px)" : "none",
      transition: "all 0.18s ease",
      boxShadow: active
        ? "0 8px 22px -10px rgba(99, 102, 241, 0.75)"
        : "none"
    }),
    upgradeCard: {
      padding: "16px",
      borderRadius: "16px",
      background:
        "linear-gradient(145deg, var(--accent-tint-strong), rgba(139, 92, 246, 0.18) 55%, rgba(6, 182, 212, 0.14))",
      border: "1px solid rgba(167, 139, 250, 0.36)",
      marginBottom: "14px"
    },
    main: {
      flex: 1,
      minWidth: 0,
      display: "flex",
      flexDirection: "column"
    },
    topbar: {
      position: "sticky",
      top: 0,
      zIndex: 30,
      height: "70px",
      padding: "0 28px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "12px",
      background: "var(--surface-topbar)",
      backdropFilter: "blur(18px)",
      borderBottom: "1px solid var(--line-soft)"
    },
    content: {
      padding: "28px",
      maxWidth: "1440px",
      width: "100%",
      margin: "0 auto",
      flex: 1,
      boxSizing: "border-box"
    },
    hero: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "20px",
      padding: "26px 28px",
      borderRadius: "20px",
      background:
        "var(--hero-bg)",
      border: "1px solid rgba(139, 92, 246, 0.34)",
      boxShadow: "0 24px 52px -24px var(--shadow-color)",
      marginBottom: "24px"
    },
    badge: {
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      padding: "5px 11px",
      borderRadius: "999px",
      fontSize: "11px",
      fontWeight: 700,
      letterSpacing: "0.08em",
      color: "var(--accent-soft-text)",
      background: "rgba(139, 92, 246, 0.22)",
      border: "1px solid rgba(196, 181, 253, 0.36)",
      marginBottom: "10px"
    },
    primaryBtn: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      padding: "11px 20px",
      borderRadius: "12px",
      border: "1px solid rgba(196, 181, 253, 0.45)",
      background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #06b6d4 100%)",
      color: "#ffffff",
      fontSize: "14px",
      fontWeight: 600,
      cursor: "pointer",
      boxShadow: "0 14px 28px -8px rgba(99, 102, 241, 0.72)"
    },
    panel: {
      borderRadius: "18px",
      background: "var(--surface-panel)",
      backdropFilter: "blur(14px)",
      border: "1px solid var(--line)",
      boxShadow: "0 18px 42px -24px var(--shadow-color)",
      overflow: "hidden",
      minWidth: 0
    },
    panelHeader: {
      padding: "20px 24px",
      borderBottom: "1px solid var(--line-soft)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "12px",
      flexWrap: "wrap"
    },
    iconBtn: {
      width: "38px",
      height: "38px",
      borderRadius: "11px",
      border: "1px solid var(--line)",
      background: "var(--surface-raised)",
      color: "var(--text-body)",
      display: "inline-grid",
      placeItems: "center",
      cursor: "pointer",
      position: "relative",
      flexShrink: 0,
      transition: "border-color 0.18s ease, background 0.18s ease, transform 0.18s ease"
    },
    errorBanner: {
      padding: "14px 18px",
      marginBottom: "20px",
      background: "rgba(239, 68, 68, 0.14)",
      border: "1px solid rgba(248, 113, 113, 0.38)",
      color: "var(--danger-text)",
      borderRadius: "12px",
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "12px"
    }
  };

  const renderStatusBadge = (decision) => {
    const cls = getDecisionClass(decision);
    const config =
      cls === "eligible"
        ? {
            Icon: CheckCircle2,
            background: "rgba(16, 185, 129, 0.16)",
            color: "var(--success-text)",
            border: "1px solid rgba(52, 211, 153, 0.38)"
          }
        : cls === "ineligible"
          ? {
              Icon: ShieldX,
              background: "rgba(244, 63, 94, 0.16)",
              color: "var(--danger-text)",
              border: "1px solid rgba(251, 113, 133, 0.38)"
            }
          : {
              Icon: AlertTriangle,
              background: "rgba(245, 158, 11, 0.16)",
              color: "var(--warning-text)",
              border: "1px solid rgba(251, 191, 36, 0.38)"
            };

    const BadgeIcon = config.Icon;

    return (
      <span
        className={`status ${cls}`}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "5px 12px",
          borderRadius: "999px",
          fontSize: "12px",
          fontWeight: 600,
          letterSpacing: "0.02em",
          whiteSpace: "nowrap",
          background: config.background,
          color: config.color,
          border: config.border
        }}
      >
        <BadgeIcon size={13} />
        {formatDecision(decision)}
      </span>
    );
  };

  const navItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard, section: "WORKSPACE" },
    { id: "new-analysis", label: "New Analysis", icon: FileText, section: "WORKSPACE" },
    {
      id: "all-cases",
      label: "All Cases",
      icon: FolderOpen,
      section: "WORKSPACE",
      active: currentPage === "all-cases" || currentPage === "case-details"
    },
    { id: "documents", label: "Documents", icon: FileText, section: "WORKSPACE" },
    { id: "evaluations", label: "Evaluations", icon: ChartNoAxesCombined, section: "INSIGHTS" },
    { id: "settings", label: "Settings", icon: Settings, section: "INSIGHTS" }
  ];

  // ==========================================
  // SIDEBAR COMPONENT
  // ==========================================
  const renderSidebar = () => (
    <>
      {mobileMenuOpen && (
        <div
          className="mobile-menu-backdrop"
          style={styles.backdrop}
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ev-sidebar ${mobileMenuOpen ? "mobile-open" : ""}`}
        style={styles.sidebar}
      >
        <div>
          <div className="brand" style={styles.brandBox}>
            <img
              className="brand-wordmark-image"
              src={theme === "light"
                ? "/images/evidentra-wordmark-light.png"
                : "/images/evidentra-wordmark.png"}
              alt="Evidentra Decision Intelligence"
            />

            <button
              type="button"
              className="ev-mobile-menu-btn"
              onClick={() => setMobileMenuOpen(false)}
              style={{ ...styles.iconBtn, width: "32px", height: "32px" }}
              aria-label="Close menu"
            >
              <X size={16} />
            </button>
          </div>

          <p className="nav-label" style={styles.navLabel}>
            WORKSPACE
          </p>

          <nav className="navigation">
            {navItems
              .filter((item) => item.section === "WORKSPACE")
              .map((item) => {
                const Icon = item.icon;
                const isActive = item.active ?? currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`nav-item ${isActive ? "active" : ""}`}
                    style={styles.navItem(isActive, hoveredNav === item.id)}
                    onMouseEnter={() => setHoveredNav(item.id)}
                    onMouseLeave={() => setHoveredNav(null)}
                    onClick={() => navigateTo(item.id)}
                  >
                    <Icon size={18} />
                    {item.label}
                  </button>
                );
              })}

            <p className="nav-label second-label" style={styles.navLabel}>
              INSIGHTS
            </p>

            {navItems
              .filter((item) => item.section === "INSIGHTS")
              .map((item) => {
                const Icon = item.icon;
                const isActive = item.active ?? currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`nav-item ${isActive ? "active" : ""}`}
                    style={styles.navItem(isActive, hoveredNav === item.id)}
                    onMouseEnter={() => setHoveredNav(item.id)}
                    onMouseLeave={() => setHoveredNav(null)}
                    onClick={() => navigateTo(item.id)}
                  >
                    <Icon size={18} />
                    {item.label}
                  </button>
                );
              })}
          </nav>
        </div>

        <div className="sidebar-bottom" style={{ marginTop: "16px" }}>
          <div className="upgrade-card" style={styles.upgradeCard}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                color: "var(--accent-soft-text)",
                marginBottom: "6px"
              }}
            >
              <Sparkles size={18} />
              <h4 style={{ margin: 0, fontSize: "13.5px", color: "var(--text-primary)" }}>
                AI Powered Decisions
              </h4>
            </div>
            <p style={{ margin: 0, fontSize: "12px", color: "var(--text-body)", lineHeight: 1.5 }}>
              Every decision backed by verified evidence.
            </p>
          </div>

          <div
            className="profile"
            style={{
               display: "flex",
    alignItems: "center",
    gap: "11px",
    padding: "10px 12px",
    borderRadius: "13px",
    background: "var(--surface-raised)",
    border: "1px solid var(--line)"
            }}
          >
            <div
              className="avatar"
              style={{
                width: "36px",
      height: "36px",
      borderRadius: "10px",
      display: "grid",
      placeItems: "center",
      fontWeight: 700,
      color: "#fff",
      background: "linear-gradient(135deg, #4f46e5, #22d3ee)",
      flexShrink: 0
              }}
            >
              {userInitial}
              
            </div>

            <div>
              <h4 style={{ margin: 0, fontSize: "13.5px", color: "var(--text-primary)" }}>
  {userName}
</h4>

<span
  style={{
    fontSize: "11.5px",
    color: "var(--text-secondary)",
    overflowWrap: "anywhere"
  }}
>
  {userEmail}
</span>
            </div>
          </div>

          <button
            type="button"
            className="nav-item nav-logout"
            style={styles.navItem(false, hoveredNav === "logout")}
            onMouseEnter={() => setHoveredNav("logout")}
            onMouseLeave={() => setHoveredNav(null)}
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Log out
          </button>
        </div>
      </aside>
    </>
  );

  const renderTopbar = (title, showSearch = false) => (
    <header
      className={`topbar ev-topbar ${showSearch ? "has-search" : ""} ${mobileMenuOpen ? "drawer-open" : ""}`}
      style={styles.topbar}
    >
      <div className="breadcrumb" style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
        <button
          type="button"
          className="icon-button mobile-menu ev-mobile-menu-btn"
          style={styles.iconBtn}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
        >
          <Menu size={19} />
        </button>

        <span className="ev-breadcrumb-parent" style={{ color: "var(--text-muted)", fontSize: "13.5px" }}>
          Workspace
        </span>
        <ChevronRight className="ev-breadcrumb-parent" size={15} style={{ color: "var(--text-muted)" }} />
        <strong
          style={{
            color: "var(--text-primary)",
            fontSize: "14px",
            fontWeight: 600,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis"
          }}
        >
          {title}
        </strong>
      </div>

      <div className="top-actions" style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
        {showSearch && (
          <div
            className="ev-search-wrap"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "0 12px",
              height: "38px",
              borderRadius: "11px",
              background: "var(--surface-raised)",
              border: searchQuery
                ? "1px solid rgba(167, 139, 250, 0.6)"
                : "1px solid var(--line)"
            }}
          >
            <Search size={16} style={{ color: "var(--text-secondary)", flexShrink: 0 }} />
            <input
              type="text"
              className="ev-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter records..."
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                color: "var(--text-primary)",
                fontSize: "13px"
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--text-secondary)",
                  cursor: "pointer",
                  display: "grid",
                  placeItems: "center",
                  padding: 0
                }}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        )}

        <button
  type="button"
  className="icon-button theme-toggle"
  style={styles.iconBtn}
  onClick={toggleTheme}
  title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
  aria-label="Toggle theme"
>
  {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
</button>

        <button
          type="button"
          className="icon-button"
          style={styles.iconBtn}
          onClick={handleRefresh}
          title="Refresh data"
        >
          <RefreshCw size={18} className={loading ? "ev-spin" : ""} />
        </button>

        {!showSearch && (
          <button
            type="button"
            className="icon-button"
            style={styles.iconBtn}
            onClick={() => setCurrentPage("all-cases")}
            title="Search cases"
          >
            <Search size={18} />
          </button>
        )}

        <div className="ev-profile-menu" ref={profileMenuRef}>
          <button
            type="button"
            className="top-avatar ev-top-avatar ev-profile-trigger"
            aria-label="Open profile menu"
            aria-haspopup="menu"
            aria-expanded={profileMenuOpen}
            onClick={() => setProfileMenuOpen((isOpen) => !isOpen)}
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "11px",
              display: "grid",
              placeItems: "center",
              fontWeight: 700,
              fontSize: "14px",
              color: "#fff",
              flexShrink: 0,
              padding: 0,
              border: "none",
              background: "linear-gradient(135deg, #4f46e5, #8b5cf6)"
            }}
          >
            <span>{userInitial}</span>
          </button>

          {profileMenuOpen && (
            <div className="ev-profile-dropdown" role="menu">
              <div className="ev-profile-dropdown-user">
                <strong>{userName}</strong>
                {userEmail && <span>{userEmail}</span>}
              </div>
              <button
                type="button"
                className="ev-profile-logout"
                role="menuitem"
                onClick={handleLogout}
              >
                <LogOut size={16} />
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );

  const renderFooter = () => (
    <footer
      style={{
        marginTop: "36px",
        paddingTop: "18px",
        borderTop: "1px solid var(--line-soft)",
        color: "var(--text-muted)",
        fontSize: "13px",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: "8px"
      }}
    >
      <span>© 2026 Evidentra AI. Evidence-driven intelligence.</span>
      <span style={{ color: "var(--text-muted)" }}>Verified Decision Workspace</span>
    </footer>
  );

  const renderErrorBanner = () =>
    error && (
      <div style={styles.errorBanner}>
        <span style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
          <FileWarning size={18} style={{ flexShrink: 0 }} />
          {error}
        </span>
        <button
          type="button"
          onClick={handleRefresh}
          style={{
            padding: "6px 12px",
            borderRadius: "8px",
            border: "1px solid rgba(248, 113, 113, 0.45)",
            background: "rgba(239, 68, 68, 0.22)",
            color: "var(--danger-text)",
            fontWeight: 600,
            fontSize: "12.5px",
            cursor: "pointer"
          }}
        >
          Retry
        </button>
      </div>
    );

 // ==========================================
// LANDING PAGE
// ==========================================
if (currentPage === "landing") {
  return (
    <LandingPage
      theme={theme}
      onToggleTheme={toggleTheme}
      onGetStarted={() => setCurrentPage("auth")}
    />
  );
}


if (currentPage === "auth") {
  return (
    <AuthPage
      theme={theme}
      onToggleTheme={toggleTheme}
      onAuthSuccess={handleAuthSuccess}
      onBack={() => setCurrentPage("landing")}
    />
  );
}

// ==========================================
// NEW ANALYSIS PAGE
// ==========================================
if (currentPage === "new-analysis") {

    return (
      <div className="app-container" style={styles.shell}>
        <style>{MOTION_STYLES}</style>
        {renderSidebar()}
        <main className="main-content" style={styles.main}>
          {renderTopbar("New Analysis")}
          <div className="dashboard-content ev-content ev-enter" style={styles.content}>
            <div className="analysis-shell-panel" style={styles.panel}>
              <NewAnalysis
                theme={theme}
                onBack={() => setCurrentPage("overview")}
                onAuthExpired={handleSessionExpired}
              />
            </div>
            {renderFooter()}
          </div>
        </main>
      </div>
    );
  }

  // ==========================================
  // CASE DETAILS PAGE
  // ==========================================
  if (currentPage === "case-details") {
    const caseData = selectedCase?.case;
    const finalDecision = caseData?.evidenceAnalysis?.finalDecision;
    const caseDocuments = selectedCase?.documents || [];

    return (
      <div className="app-container" style={styles.shell}>
        <style>{MOTION_STYLES}</style>
        {renderSidebar()}

        <main className="main-content" style={styles.main}>
          {renderTopbar("Case Details")}

          <div className="dashboard-content ev-content ev-enter" style={styles.content}>
            {renderErrorBanner()}

            {loading && <LoadingState hasData={false} label="Loading case details" />}

            <button
              type="button"
              className="text-button case-details-back"
              onClick={() => setCurrentPage("all-cases")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "var(--surface-raised)",
                border: "1px solid rgba(129, 140, 248, 0.25)",
                color: "var(--text-body)",
                padding: "9px 15px",
                borderRadius: "10px",
                cursor: "pointer",
                marginBottom: "20px",
                fontSize: "13.5px",
                fontWeight: 500
              }}
            >
              <ArrowLeft size={16} />
              Back to All Cases
            </button>

            {caseData && (
              <>
                <section
                  className="welcome-section ev-hero"
                  style={{
                    ...styles.hero,
                    borderLeft: `4px solid ${
                      (VERDICT_STYLES[getDecisionClass(finalDecision?.decision)] || VERDICT_STYLES.review).color
                    }`
                  }}
                >
                  <div style={{ maxWidth: "780px", minWidth: 0 }}>
                    <div className="welcome-badge" style={styles.badge}>
                      <Sparkles size={13} />
                      SAVED ANALYSIS
                    </div>

                    <h1
                      style={{
                        margin: "0 0 8px",
                        fontSize: "28px",
                        fontWeight: 700,
                        color: "var(--text-primary)",
                        overflowWrap: "anywhere"
                      }}
                    >
                      {caseData.caseId}
                    </h1>

                    <p className="case-detail-question" style={{ margin: 0, color: "var(--text-body)", lineHeight: 1.65 }}>
                      {caseData.question}
                    </p>
                  </div>

                  <VerdictSeal
                    kind={getDecisionClass(finalDecision?.decision)}
                    evidence={finalDecision?.evidenceDocumentIds?.length ?? 0}
                    conflicts={finalDecision?.conflicts?.length ?? 0}
                    gaps={finalDecision?.missingInformation?.length ?? 0}
                  />
                </section>

                <div className="cases-panel" style={styles.panel}>
                  <div className="panel-header ev-panel-header" style={styles.panelHeader}>
                    <div>
                      <h3 style={{ margin: 0, color: "var(--text-primary)", fontSize: "17px" }}>
                        Decision Reasoning
                      </h3>
                      <p style={{ margin: "4px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
                        Explanation generated by the decision engine.
                      </p>
                    </div>
                  </div>

                  <div style={{ padding: "24px" }}>
                    <p
                      style={{
                        margin: 0,
                        whiteSpace: "pre-wrap",
                        lineHeight: 1.82,
                        color: "var(--text-body)"
                      }}
                    >
                      {finalDecision?.reasoning || "No reasoning available."}
                    </p>
                  </div>
                </div>

                <div className="cases-panel" style={{ ...styles.panel, marginTop: "24px" }}>
                  <div className="panel-header ev-panel-header" style={styles.panelHeader}>
                    <div>
                      <h3 style={{ margin: 0, color: "var(--text-primary)", fontSize: "17px" }}>
                        Supporting Evidence
                      </h3>
                      <p style={{ margin: "4px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
                        Documents used to support this decision.
                      </p>
                    </div>
                  </div>

                  <div style={{ padding: "24px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
                    {finalDecision?.evidenceDocumentIds?.length > 0 ? (
                      finalDecision.evidenceDocumentIds.map((id) => (
                        <span
                          key={id}
                          className="status eligible"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            padding: "8px 14px",
                            borderRadius: "10px",
                            fontSize: "13px",
                            fontWeight: 600,
                            background: "rgba(99, 102, 241, 0.2)",
                            color: "var(--accent-soft-text)",
                            border: "1px solid rgba(129, 140, 248, 0.42)"
                          }}
                        >
                          {id}
                        </span>
                      ))
                    ) : (
                      <p style={{ margin: 0, color: "var(--text-secondary)" }}>
                        No evidence documents available.
                      </p>
                    )}
                  </div>
                </div>

                <div className="cases-panel" style={{ ...styles.panel, marginTop: "24px" }}>
                  <div className="panel-header ev-panel-header" style={styles.panelHeader}>
                    <div>
                      <h3 style={{ margin: 0, color: "var(--text-primary)", fontSize: "17px" }}>
                        Uploaded Documents
                      </h3>
                      <p style={{ margin: "4px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
                        Documents associated with this case.
                      </p>
                    </div>
                    <span style={pillCounterStyle}>{caseDocuments.length} Files</span>
                  </div>

                  <div className="table-container ev-table-wrap" style={{ overflowX: "auto" }}>
                    <table className="ev-tbl-case-docs" style={{ width: "100%", borderCollapse: "collapse" }}>
                      <thead>
                        <tr style={{ background: "var(--surface-raised)" }}>
                          <th style={thStyle}>DOCUMENT ID</th>
                          <th style={thStyle}>FILENAME</th>
                          <th style={thStyle}>TYPE</th>
                          <th style={thStyle}>SIZE</th>
                        </tr>
                      </thead>
                      <tbody>
                        {caseDocuments.map((doc) => {
                          const rowKey = `case-doc-${doc.documentId}`;
                          return (
                            <tr
                              key={doc.documentId}
                              onMouseEnter={() => setHoveredRow(rowKey)}
                              onMouseLeave={() => setHoveredRow(null)}
                              style={{
                                ...trStyle,
                                background: hoveredRow === rowKey ? "var(--accent-tint)" : "transparent"
                              }}
                            >
                              <td className="case-id" style={{ ...tdStyle, color: "var(--case-id-color)", fontWeight: 600 }}>
                                {doc.documentId}
                              </td>
                              <td style={tdStyle}>{doc.filename}</td>
                              <td style={tdStyle}>{doc.mimeType}</td>
                              <td style={tdStyle}>{(doc.fileSize / 1024).toFixed(2)} KB</td>
                            </tr>
                          );
                        })}

                        {caseDocuments.length === 0 && (
                          <tr>
                            <td colSpan="4" style={{ ...tdStyle, textAlign: "center", color: "var(--text-secondary)" }}>
                              No documents found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: "24px",
                    marginTop: "24px"
                  }}
                >
                  <div className="cases-panel" style={styles.panel}>
                    <div className="panel-header ev-panel-header" style={styles.panelHeader}>
                      <div>
                        <h3 style={{ margin: 0, color: "var(--text-primary)", fontSize: "17px" }}>
                          Conflicts
                        </h3>
                        <p style={{ margin: "4px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
                          Conflicting information detected during analysis.
                        </p>
                      </div>
                    </div>

                    <div style={{ padding: "24px" }}>
                      {finalDecision?.conflicts?.length > 0 ? (
                        finalDecision.conflicts.map((conflict, index) => (
                          <p
                            key={index}
                            style={{
                              margin: "0 0 12px",
                              padding: "10px 14px",
                              borderRadius: "10px",
                              background: "rgba(244, 63, 94, 0.12)",
                              border: "1px solid rgba(251, 113, 133, 0.28)",
                              color: "var(--danger-text)",
                              fontSize: "13.5px"
                            }}
                          >
                            {typeof conflict === "string" ? conflict : JSON.stringify(conflict)}
                          </p>
                        ))
                      ) : (
                        <p style={{ margin: 0, color: "var(--text-secondary)" }}>No conflicts detected.</p>
                      )}
                    </div>
                  </div>

                  <div className="cases-panel" style={styles.panel}>
                    <div className="panel-header ev-panel-header" style={styles.panelHeader}>
                      <div>
                        <h3 style={{ margin: 0, color: "var(--text-primary)", fontSize: "17px" }}>
                          Missing Information
                        </h3>
                        <p style={{ margin: "4px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
                          Information required for a complete decision.
                        </p>
                      </div>
                    </div>

                    <div style={{ padding: "24px" }}>
                      {finalDecision?.missingInformation?.length > 0 ? (
                        finalDecision.missingInformation.map((item, index) => (
                          <p
                            key={index}
                            style={{
                              margin: "0 0 12px",
                              padding: "10px 14px",
                              borderRadius: "10px",
                              background: "rgba(245, 158, 11, 0.12)",
                              border: "1px solid rgba(251, 191, 36, 0.28)",
                              color: "var(--warning-text)",
                              fontSize: "13.5px"
                            }}
                          >
                            {typeof item === "string" ? item : JSON.stringify(item)}
                          </p>
                        ))
                      ) : (
                        <p style={{ margin: 0, color: "var(--text-secondary)" }}>No missing information.</p>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}

            {!caseData && !loading && (
              <div className="cases-panel" style={{ ...styles.panel, padding: "24px", color: "var(--text-secondary)" }}>
                Case details are not available.
              </div>
            )}

            {renderFooter()}
          </div>
        </main>
      </div>
    );
  }

  // ==========================================
  // MAIN DASHBOARD
  // ==========================================
  const currentTitle =
    currentPage === "all-cases"
      ? "All Cases"
      : currentPage === "documents"
        ? "Documents"
        : currentPage === "evaluations"
          ? "Evaluations"
          : currentPage === "settings"
            ? "Settings"
            : "Overview";

  return (
    <div className="app-container" style={styles.shell}>
      <style>{MOTION_STYLES}</style>
      {renderSidebar()}

      <main className="main-content" style={styles.main}>
        {renderTopbar(
          currentTitle,
          currentPage === "all-cases" || currentPage === "documents"
        )}

        <div
          className={`dashboard-content ev-content ev-enter ${currentPage === "overview" ? "ev-overview-page" : ""}`}
          key={currentPage}
          style={styles.content}
        >
          {renderErrorBanner()}

          {loading && (
            <LoadingState
              hasData={currentPage === "documents" ? documents.length > 0 : cases.length > 0}
              label={`Loading ${currentPage === "documents" ? "documents" : "cases"}`}
            />
          )}

          {/* ==================================
              DOCUMENTS PAGE
          ================================== */}
          {currentPage === "documents" && (
            <>
              <section className="welcome-section ev-hero" style={styles.hero}>
                <div>
                  <div className="welcome-badge" style={styles.badge}>
                    <FileText size={13} />
                    DOCUMENT MANAGEMENT
                  </div>

                  <h1 style={{ margin: "0 0 6px", fontSize: "30px", color: "var(--text-primary)" }}>
                    Documents
                  </h1>

                  <p style={{ margin: 0, color: "var(--text-secondary)" }}>
                    View all documents uploaded to Evidentra AI.
                  </p>
                </div>

                <button
                  type="button"
                  className="primary-button ev-primary-btn"
                  style={styles.primaryBtn}
                  onClick={fetchDocuments}
                >
                  <RefreshCw size={17} className={loading ? "ev-spin" : ""} />
                  Refresh
                </button>
              </section>

              <section className="stats-grid ev-stats-grid">
                <div className="stat-card ev-stat-card" style={statCardStyle("indigo")}>
                  <div className="stat-icon" style={iconBadgeStyle("indigo")}>
                    <FileText size={20} />
                  </div>
                  <p style={statLabelStyle}>Total Documents</p>
                  <h2 style={statValueStyle}>{documents.length}</h2>
                </div>

                <div className="stat-card ev-stat-card" style={statCardStyle("emerald")}>
                  <div className="stat-icon" style={iconBadgeStyle("emerald")}>
                    <FolderOpen size={20} />
                  </div>
                  <p style={statLabelStyle}>PDF Documents</p>
                  <h2 style={statValueStyle}>
                    {documents.filter((doc) => doc.mimeType === "application/pdf").length}
                  </h2>
                </div>

                <div className="stat-card ev-stat-card" style={statCardStyle("amber")}>
                  <div className="stat-icon" style={iconBadgeStyle("amber")}>
                    <FileText size={20} />
                  </div>
                  <p style={statLabelStyle}>Text Documents</p>
                  <h2 style={statValueStyle}>
                    {
                      documents.filter((doc) =>
                        doc.filename?.toLowerCase().endsWith(".txt")
                      ).length
                    }
                  </h2>
                </div>
              </section>

              <div className="cases-panel" style={styles.panel}>
                <div className="panel-header ev-panel-header" style={styles.panelHeader}>
                  <div>
                    <h3 style={{ margin: 0, color: "var(--text-primary)", fontSize: "17px" }}>
                      Uploaded Documents
                    </h3>
                    <p style={{ margin: "4px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
                      All documents stored in your database.
                    </p>
                  </div>

                  <span style={pillCounterStyle}>{filteredDocuments.length} Documents</span>
                </div>

                <div className="table-container ev-table-wrap" style={{ overflowX: "auto" }}>
                  <table className="ev-tbl-docs" style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ background: "var(--surface-raised)" }}>
                        <th style={thStyle}>DOCUMENT ID</th>
                        <th style={thStyle}>FILENAME</th>
                        <th style={thStyle}>FILE TYPE</th>
                        <th style={thStyle}>FILE SIZE</th>
                        <th style={thStyle}>CASE ID</th>
                        <th style={thStyle}>UPLOAD DATE</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredDocuments.map((doc) => {
                        const rowKey = `doc-${doc.id || doc.documentId}`;
                        return (
                          <tr
                            key={doc.id || doc.documentId}
                            onMouseEnter={() => setHoveredRow(rowKey)}
                            onMouseLeave={() => setHoveredRow(null)}
                            style={{
                              ...trStyle,
                              background: hoveredRow === rowKey ? "var(--accent-tint)" : "transparent"
                            }}
                          >
                            <td className="case-id" style={{ ...tdStyle, color: "var(--case-id-color)", fontWeight: 600 }}>
                              {doc.documentId}
                            </td>
                            <td style={tdStyle}>{doc.filename}</td>
                            <td style={tdStyle}>
                              {doc.mimeType === "application/pdf" ? "PDF" : "TXT"}
                            </td>
                            <td style={tdStyle}>{(doc.fileSize / 1024).toFixed(2)} KB</td>
                            <td className="case-id" style={{ ...tdStyle, color: "var(--accent-soft-text)" }}>
                              {doc.caseId}
                            </td>
                            <td className="date" style={{ ...tdStyle, color: "var(--text-secondary)" }}>
                              {formatDate(doc.uploadedAt)}
                            </td>
                          </tr>
                        );
                      })}

                      {!loading && filteredDocuments.length === 0 && (
                        <tr>
                        <td colSpan="6" style={{ padding: 0, borderBottom: "none" }}>
                          <EmptyState
                            icon={normalizedQuery ? SearchX : FileText}
                            title={normalizedQuery ? "No documents match your search" : "No documents uploaded yet"}
                            text={normalizedQuery ? "Try a different filename or case ID." : "Documents you upload during an analysis are listed here."}
                            actionLabel={normalizedQuery ? "Clear search" : "Upload documents"}
                            onAction={() => (normalizedQuery ? setSearchQuery("") : setCurrentPage("new-analysis"))}
                          />
                        </td>
                      </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ==================================
              EVALUATIONS PAGE
          ================================== */}
          {currentPage === "evaluations" && (
            <>
              <section className="welcome-section ev-hero" style={styles.hero}>
                <div>
                  <div className="welcome-badge" style={styles.badge}>
                    <ChartNoAxesCombined size={13} />
                    DECISION ANALYTICS
                  </div>

                  <h1 style={{ margin: "0 0 6px", fontSize: "30px", color: "var(--text-primary)" }}>
                    Evaluations
                  </h1>

                  <p style={{ margin: 0, color: "var(--text-secondary)" }}>
                    Monitor decision outcomes and evidence-based evaluations.
                  </p>
                </div>

                <button
                  type="button"
                  className="primary-button ev-primary-btn"
                  style={styles.primaryBtn}
                  onClick={fetchCases}
                >
                  <RefreshCw size={17} className={loading ? "ev-spin" : ""} />
                  Refresh
                </button>
              </section>

              <section className="stats-grid ev-stats-grid">
                {stats.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div className="stat-card ev-stat-card" key={stat.title} style={statCardStyle(stat.accent)}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div className="stat-icon" style={iconBadgeStyle(stat.accent)}>
                          <Icon size={20} />
                        </div>
                        <span style={{ fontSize: "12.5px", color: "var(--text-muted)" }}>{stat.meta}</span>
                      </div>
                      <p style={statLabelStyle}>{idx === 0 ? "Total Evaluations" : stat.title}</p>
                      <h2 style={statValueStyle}>{stat.value}</h2>
                    </div>
                  );
                })}
              </section>

              <div className="cases-panel" style={styles.panel}>
                <div className="panel-header ev-panel-header" style={styles.panelHeader}>
                  <div>
                    <h3 style={{ margin: 0, color: "var(--text-primary)", fontSize: "17px" }}>
                      Decision Distribution
                    </h3>
                    <p style={{ margin: "4px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
                      Breakdown of all evaluated cases.
                    </p>
                  </div>
                </div>

                <div style={{ padding: "24px" }}>
                  {[
                    {
                      label: "Eligible",
                      count: eligibleCases,
                      gradient: "linear-gradient(90deg, #10b981, #22d3ee)"
                    },
                    {
                      label: "Ineligible",
                      count: ineligibleCases,
                      gradient: "linear-gradient(90deg, #e11d48, #fb7185)"
                    },
                    {
                      label: "Needs Review",
                      count: reviewCases,
                      gradient: "linear-gradient(90deg, #d97706, #fbbf24)"
                    }
                  ].map((row, i) => {
                    const pct = totalCases ? Math.round((row.count / totalCases) * 100) : 0;
                    return (
                      <div key={row.label} style={{ marginBottom: i < 2 ? "24px" : 0 }}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginBottom: "10px",
                            fontSize: "14px"
                          }}
                        >
                          <strong style={{ color: "var(--text-primary)" }}>{row.label}</strong>
                          <span style={{ color: "var(--text-secondary)" }}>
                            {row.count} cases ({pct}%)
                          </span>
                        </div>

                        <div
                          className="evaluation-progress-track"
                          style={{
                            height: "11px",
                            background: "var(--surface-track)",
                            borderRadius: "999px",
                            overflow: "hidden",
                            border: "1px solid var(--line-soft)"
                          }}
                        >
                          <div
                            style={{
                              width: `${totalCases ? (row.count / totalCases) * 100 : 0}%`,
                              height: "100%",
                              background: row.gradient,
                              borderRadius: "999px",
                              transition: "width 0.5s cubic-bezier(0.22, 1, 0.36, 1)"
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="cases-panel" style={{ ...styles.panel, marginTop: "24px" }}>
                <div className="panel-header ev-panel-header" style={styles.panelHeader}>
                  <div>
                    <h3 style={{ margin: 0, color: "var(--text-primary)", fontSize: "17px" }}>
                      Evaluation History
                    </h3>
                    <p style={{ margin: "4px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
                      Previously saved decision analyses.
                    </p>
                  </div>

                  <span style={pillCounterStyle}>{totalCases} Evaluations</span>
                </div>

                <div className="table-container ev-table-wrap" style={{ overflowX: "auto" }}>
                  <table className="ev-tbl-evals" style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ background: "var(--surface-raised)" }}>
                        <th style={thStyle}>CASE ID</th>
                        <th style={thStyle}>QUESTION</th>
                        <th style={thStyle}>DECISION</th>
                        <th style={thStyle}>STATUS</th>
                        <th style={thStyle}>DATE</th>
                        <th style={thStyle}>ACTION</th>
                      </tr>
                    </thead>

                    <tbody>
                      {cases.map((item) => {
                        const decision = getDecision(item);
                        const rowKey = `eval-${item.id || item._id || item.caseId}`;

                        return (
                          <tr
                            key={rowKey}
                            onMouseEnter={() => setHoveredRow(rowKey)}
                            onMouseLeave={() => setHoveredRow(null)}
                            style={{
                              ...trStyle,
                              background: hoveredRow === rowKey ? "var(--accent-tint)" : "transparent"
                            }}
                          >
                            <td className="case-id" style={{ ...tdStyle, color: "var(--case-id-color)", fontWeight: 600, whiteSpace: "nowrap" }}>
                              {item.caseId}
                            </td>
                            <td style={tdStyle}>
                              <span className="ev-question-preview" title={item.question}>
                                {item.question}
                              </span>
                            </td>
                            <td style={tdStyle}>{renderStatusBadge(decision)}</td>
                            <td style={{ ...tdStyle, color: "var(--text-body)" }}>{item.status}</td>
                            <td className="date" style={{ ...tdStyle, color: "var(--text-secondary)", whiteSpace: "nowrap" }}>
                              {formatDate(item.createdAt)}
                            </td>
                            <td style={tdStyle}>
                              <button
                                type="button"
                                className="text-button ev-view-btn"
                                onClick={() => handleViewCase(item.caseId)}
                                style={viewBtnStyle}
                              >
                                <Eye size={15} />
                                View
                              </button>
                            </td>
                          </tr>
                        );
                      })}

                      {!loading && cases.length === 0 && (
                        <tr>
                          <td colSpan="6" style={{ padding: 0, borderBottom: "none" }}>
                            <EmptyState
                              icon={ChartNoAxesCombined}
                              title="No evaluations yet"
                              text="Completed analyses will show up here with their decisions."
                              actionLabel="Start an analysis"
                              onAction={() => setCurrentPage("new-analysis")}
                            />
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ==================================
              OVERVIEW PAGE
          ================================== */}
          {currentPage === "overview" && (
            <>
              <section className="welcome-section ev-hero" style={styles.hero}>
                <div>
                  <div className="welcome-badge" style={styles.badge}>
                    <Sparkles size={13} />
                    AI DECISION INTELLIGENCE
                  </div>

                  <h1>
  {greeting}, {userName}
</h1>

                  <p style={{ margin: 0, color: "var(--text-secondary)" }}>
                    Here&apos;s what&apos;s happening with your evidence-based decisions.
                  </p>
                </div>

                <button
                  type="button"
                  className="primary-button ev-primary-btn"
                  style={styles.primaryBtn}
                  onClick={() => setCurrentPage("new-analysis")}
                >
                  <Plus size={18} />
                  New Analysis
                </button>
              </section>

              <section className="stats-grid ev-stats-grid">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;

                  return (
                    <div className="stat-card ev-stat-card" key={index} style={statCardStyle(stat.accent)}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div className="stat-icon" style={iconBadgeStyle(stat.accent)}>
                          <Icon size={20} />
                        </div>
                        <span style={{ fontSize: "12.5px", color: "var(--text-muted)" }}>{stat.meta}</span>
                      </div>

                      <p style={statLabelStyle}>{stat.title}</p>
                      <h2 style={statValueStyle}>{stat.value}</h2>
                    </div>
                  );
                })}
              </section>

              <section className="cases-panel ev-mix" style={{ ...styles.panel, padding: "20px 24px", marginBottom: "24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "8px", marginBottom: "14px" }}>
                  <div>
                    <h3 style={{ margin: 0, color: "var(--text-primary)", fontSize: "17px" }}>
                      Verdict Distribution
                    </h3>
                    <p style={{ margin: "4px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
                      How your {totalCases} {totalCases === 1 ? "decision splits" : "decisions split"} across outcomes.
                    </p>
                  </div>
                </div>

                <div
                  className="ev-mix-bar"
                  role="img"
                  aria-label={`Eligible ${kindCounts.eligible}, needs review ${kindCounts.review}, ineligible ${kindCounts.ineligible}`}
                >
                  {totalCases === 0 ? (
                    <span className="ev-mix-empty" />
                  ) : (
                    [
                      { id: "eligible", color: "var(--success)" },
                      { id: "review", color: "var(--warning)" },
                      { id: "ineligible", color: "var(--danger)" }
                    ]
                      .filter((seg) => kindCounts[seg.id] > 0)
                      .map((seg) => (
                        <span
                          key={seg.id}
                          className="ev-mix-seg"
                          style={{ flexGrow: kindCounts[seg.id], background: seg.color }}
                        />
                      ))
                  )}
                </div>

                <div className="ev-mix-legend">
                  {[
                    { id: "eligible", label: "Eligible", color: "var(--success)" },
                    { id: "review", label: "Needs Review", color: "var(--warning)" },
                    { id: "ineligible", label: "Ineligible", color: "var(--danger)" }
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="ev-mix-item"
                      onClick={() => {
                        setDecisionFilter(item.id);
                        setCurrentPage("all-cases");
                      }}
                    >
                      <span className="ev-mix-dot" style={{ background: item.color }} />
                      <span className="ev-mix-name">{item.label}</span>
                      <b>{kindCounts[item.id]}</b>
                      <span className="ev-mix-pct">
                        {totalCases ? `${Math.round((kindCounts[item.id] / totalCases) * 100)}%` : "0%"}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              <section className="dashboard-grid ev-dashboard-grid">
                <div className="cases-panel" style={styles.panel}>
                  <div className="panel-header ev-panel-header" style={styles.panelHeader}>
                    <div>
                      <h3 style={{ margin: 0, color: "var(--text-primary)", fontSize: "17px" }}>
                        Recent Analyses
                      </h3>
                      <p style={{ margin: "4px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
                        Monitor your latest eligibility decisions.
                      </p>
                    </div>

                    <button
                      type="button"
                      className="text-button"
                      onClick={() => setCurrentPage("all-cases")}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        background: "transparent",
                        border: "none",
                        color: "var(--case-id-color)",
                        fontWeight: 600,
                        fontSize: "13.5px",
                        cursor: "pointer"
                      }}
                    >
                      View all <ArrowUpRight size={16} />
                    </button>
                  </div>

                  <div className="table-container ev-table-wrap" style={{ overflowX: "auto" }}>
                    <table className="ev-tbl-recent" style={{ width: "100%", borderCollapse: "collapse" }}>
                      <thead>
                        <tr style={{ background: "var(--surface-raised)" }}>
                          <th style={thStyle}>CASE ID</th>
                          <th style={thStyle}>QUESTION</th>
                          <th style={thStyle}>DECISION</th>
                          <th style={thStyle}>DATE</th>
                          <th style={thStyle}>ACTION</th>
                        </tr>
                      </thead>

                      <tbody>
                        {cases.slice(0, 5).map((item) => {
                          const decision = getDecision(item);
                          const rowKey = `overview-${item.id || item._id || item.caseId}`;

                          return (
                            <tr
                              key={rowKey}
                              onMouseEnter={() => setHoveredRow(rowKey)}
                              onMouseLeave={() => setHoveredRow(null)}
                              style={{
                                ...trStyle,
                                background: hoveredRow === rowKey ? "var(--accent-tint)" : "transparent"
                              }}
                            >
                              <td className="case-id" style={{ ...tdStyle, color: "var(--case-id-color)", fontWeight: 600, whiteSpace: "nowrap" }}>
                                {item.caseId}
                              </td>
                              <td style={tdStyle}>
                                <span className="ev-question-preview" title={item.question}>
                                  {item.question}
                                </span>
                              </td>
                              <td style={tdStyle}>{renderStatusBadge(decision)}</td>
                              <td className="date" style={{ ...tdStyle, color: "var(--text-secondary)", whiteSpace: "nowrap" }}>
                                {formatDate(item.createdAt)}
                              </td>
                              <td style={tdStyle}>
                                <button
                                  type="button"
                                  className="text-button ev-view-btn"
                                  onClick={() => handleViewCase(item.caseId)}
                                  style={viewBtnStyle}
                                >
                                  <Eye size={15} />
                                  View
                                </button>
                              </td>
                            </tr>
                          );
                        })}

                        {!loading && cases.length === 0 && (
                          <tr>
                            <td colSpan="5" style={{ padding: 0, borderBottom: "none" }}>
                              <EmptyState
                                title="No analyses yet"
                                text="Upload evidence documents and ask a question to get your first verdict."
                                actionLabel="Create first analysis"
                                onAction={() => setCurrentPage("new-analysis")}
                              />
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="activity-panel" style={{ ...styles.panel, padding: "20px" }}>
                  <div style={{ marginBottom: "18px" }}>
                    <h3 style={{ margin: 0, color: "var(--text-primary)", fontSize: "17px" }}>
                      System Activity
                    </h3>
                    <p style={{ margin: "4px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
                      Decision engine overview.
                    </p>
                  </div>

                  {[
                    {
                      title: "Analysis Engine",
                      subtitle: "Ready for processing",
                      icon: Activity,
                      color: "var(--accent-soft-text)",
                      bg: "rgba(139, 92, 246, 0.18)"
                    },
                    {
                      title: "Evidence Validation",
                      subtitle: "Validation enabled",
                      icon: ShieldCheck,
                      color: "var(--success-text)",
                      bg: "rgba(16, 185, 129, 0.18)"
                    },
                    {
                      title: "Document Processing",
                      subtitle: "Ready for upload",
                      icon: FileText,
                      color: "var(--case-id-color)",
                      bg: "rgba(34, 211, 238, 0.16)"
                    }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="activity-item ev-activity-item"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          padding: "12px",
                          borderRadius: "13px",
                          background: "var(--surface-raised)",
                          border: "1px solid var(--line-soft)",
                          marginBottom: "10px"
                        }}
                      >
                        <div
                          style={{
                            width: "38px",
                            height: "38px",
                            borderRadius: "10px",
                            display: "grid",
                            placeItems: "center",
                            background: item.bg,
                            color: item.color,
                            flexShrink: 0
                          }}
                        >
                          <Icon size={18} />
                        </div>

                        <div style={{ flex: 1, minWidth: 0 }}>
                          <h4 style={{ margin: 0, fontSize: "13.5px", color: "var(--text-primary)" }}>
                            {item.title}
                          </h4>
                          <p style={{ margin: "2px 0 0", fontSize: "12px", color: "var(--text-secondary)" }}>
                            {item.subtitle}
                          </p>
                        </div>

                        <span
                          className="live-dot ev-live-dot"
                          style={{
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            background: "#34d399"
                          }}
                        />
                      </div>
                    );
                  })}

                  <div
                    className="ai-banner"
                    style={{
                      marginTop: "14px",
                      padding: "18px",
                      borderRadius: "15px",
                      background:
                        "linear-gradient(135deg, var(--accent-tint-strong), rgba(139, 92, 246, 0.2), rgba(6, 182, 212, 0.18))",
                      border: "1px solid rgba(167, 139, 250, 0.38)"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--accent-soft-text)" }}>
                      <Sparkles size={19} />
                      <h4 style={{ margin: 0, color: "var(--text-primary)", fontSize: "14.5px" }}>
                        Decisions you can trust.
                      </h4>
                    </div>
                    <p style={{ margin: "8px 0 0", fontSize: "12.5px", color: "var(--text-body)", lineHeight: 1.6 }}>
                      Evidentra connects policies, verified records and evidence to produce explainable decisions.
                    </p>
                  </div>
                </div>
              </section>
            </>
          )}

          {/* ==================================
              ALL CASES PAGE
          ================================== */}
          {currentPage === "all-cases" && (
            <>
              <section className="welcome-section ev-hero" style={styles.hero}>
                <div>
                  <div className="welcome-badge" style={styles.badge}>
                    <FolderOpen size={13} />
                    CASE MANAGEMENT
                  </div>

                  <h1 style={{ margin: "0 0 6px", fontSize: "30px", color: "var(--text-primary)" }}>
                    All Cases
                  </h1>

                  <p style={{ margin: 0, color: "var(--text-secondary)" }}>
                    View and manage all your saved evidence-based analyses.
                  </p>
                </div>

                <button
                  type="button"
                  className="primary-button ev-primary-btn"
                  style={styles.primaryBtn}
                  onClick={() => setCurrentPage("new-analysis")}
                >
                  <Plus size={18} />
                  New Analysis
                </button>
              </section>

              <div className="stats-grid ev-stats-grid">
                <div className="stat-card ev-stat-card" style={statCardStyle("indigo")}>
                  <p style={statLabelStyle}>Total Saved Cases</p>
                  <h2 style={statValueStyle}>{totalCases}</h2>
                </div>
                <div className="stat-card ev-stat-card" style={statCardStyle("emerald")}>
                  <p style={statLabelStyle}>Eligible</p>
                  <h2 style={statValueStyle}>{eligibleCases}</h2>
                </div>
                <div className="stat-card ev-stat-card" style={statCardStyle("rose")}>
                  <p style={statLabelStyle}>Ineligible</p>
                  <h2 style={statValueStyle}>{ineligibleCases}</h2>
                </div>
                <div className="stat-card ev-stat-card" style={statCardStyle("amber")}>
                  <p style={statLabelStyle}>Needs Review</p>
                  <h2 style={statValueStyle}>{reviewCases}</h2>
                </div>
              </div>

              <div className="cases-panel" style={styles.panel}>
                <div className="panel-header ev-panel-header" style={styles.panelHeader}>
                  <div>
                    <h3 style={{ margin: 0, color: "var(--text-primary)", fontSize: "17px" }}>
                      Saved Analyses
                    </h3>
                    <p style={{ margin: "4px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
                      {filteredCases.length} of {totalCases} cases shown.
                    </p>
                  </div>

                  <button
                    type="button"
                    className="text-button ev-view-btn"
                    onClick={fetchCases}
                    style={viewBtnStyle}
                  >
                    <RefreshCw size={15} className={loading ? "ev-spin" : ""} />
                    Refresh
                  </button>
                </div>

                <div className="ev-chips" role="group" aria-label="Filter cases by verdict">
                  {[
                    { id: "all", label: "All", count: totalCases },
                    { id: "eligible", label: "Eligible", count: kindCounts.eligible },
                    { id: "review", label: "Needs Review", count: kindCounts.review },
                    { id: "ineligible", label: "Ineligible", count: kindCounts.ineligible }
                  ].map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      className={`ev-chip ev-chip-${chip.id} ${decisionFilter === chip.id ? "active" : ""}`}
                      aria-pressed={decisionFilter === chip.id}
                      onClick={() => setDecisionFilter(chip.id)}
                    >
                      {chip.label}
                      <span className="ev-chip-count">{chip.count}</span>
                    </button>
                  ))}
                </div>

                <div className="table-container ev-table-wrap" style={{ overflowX: "auto" }}>
                  <table className="ev-tbl-cases" style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ background: "var(--surface-raised)" }}>
                        <th style={thStyle}>CASE ID</th>
                        <th style={thStyle}>QUESTION</th>
                        <th style={thStyle}>STATUS</th>
                        <th style={thStyle}>DECISION</th>
                        <th style={thStyle}>DOCUMENTS</th>
                        <th style={thStyle}>DATE</th>
                        <th style={thStyle}>ACTION</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredCases.map((item) => {
                        const decision = getDecision(item);
                        const rowKey = `all-${item.id || item._id || item.caseId}`;

                        return (
                          <tr
                            key={rowKey}
                            onMouseEnter={() => setHoveredRow(rowKey)}
                            onMouseLeave={() => setHoveredRow(null)}
                            style={{
                              ...trStyle,
                              background: hoveredRow === rowKey ? "var(--accent-tint)" : "transparent"
                            }}
                          >
                            <td className="case-id" style={{ ...tdStyle, color: "var(--case-id-color)", fontWeight: 600, whiteSpace: "nowrap" }}>
                              {item.caseId}
                            </td>
                            <td style={tdStyle}>
                              <span className="ev-question-preview" title={item.question}>
                                {item.question}
                              </span>
                            </td>
                            <td style={{ ...tdStyle, color: "var(--text-body)" }}>{item.status}</td>
                            <td style={tdStyle}>{renderStatusBadge(decision)}</td>
                            <td style={tdStyle}>{item.documentCount ?? 0}</td>
                            <td className="date" style={{ ...tdStyle, color: "var(--text-secondary)", whiteSpace: "nowrap" }}>
                              {formatDate(item.createdAt)}
                            </td>
                            <td style={tdStyle}>
                              <button
                                type="button"
                                className="text-button ev-view-btn"
                                onClick={() => handleViewCase(item.caseId)}
                                style={viewBtnStyle}
                              >
                                <Eye size={15} />
                                View
                              </button>
                            </td>
                          </tr>
                        );
                      })}

                      {!loading && filteredCases.length === 0 && (
                        <tr>
                          <td colSpan="7" style={{ padding: 0, borderBottom: "none" }}>
                            {cases.length === 0 ? (
                              <EmptyState
                                title="No saved cases yet"
                                text="Your analyses are saved automatically once the engine returns a verdict."
                                actionLabel="Create first analysis"
                                onAction={() => setCurrentPage("new-analysis")}
                              />
                            ) : (
                              <EmptyState
                                icon={SearchX}
                                title="No cases match these filters"
                                text="Try another verdict filter or clear your search."
                                actionLabel="Clear filters"
                                onAction={clearCaseFilters}
                              />
                            )}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ==================================
              SETTINGS PAGE
          ================================== */}
          {currentPage === "settings" && (
            <>
              <section className="welcome-section ev-hero" style={styles.hero}>
                <div>
                  <div className="welcome-badge" style={styles.badge}>
                    <Settings size={13} />
                    APPLICATION CONFIGURATION
                  </div>

                  <h1 style={{ margin: "0 0 6px", fontSize: "30px", color: "var(--text-primary)" }}>
                    Settings
                  </h1>

                  <p style={{ margin: 0, color: "var(--text-secondary)" }}>
                    Application information and system configuration.
                  </p>
                </div>
              </section>

              <div className="cases-panel" style={styles.panel}>
                <div className="panel-header ev-panel-header" style={styles.panelHeader}>
                  <div>
                    <h3 style={{ margin: 0, color: "var(--text-primary)", fontSize: "17px" }}>
                      Application Information
                    </h3>
                    <p style={{ margin: "4px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
                      Current Evidentra AI application details.
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    padding: "24px",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "18px"
                  }}
                >
                  {[
                    ["Application Name", "Evidentra AI"],
                    ["Application Type", "AI-Powered Decision Intelligence"],
                    ["Database", "MongoDB"],
                    ["Backend", "Node.js + Express"],
                    ["AI Integration", "Google Gemini"]
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="ev-stat-card"
                      style={{
                        padding: "16px",
                        borderRadius: "14px",
                        background: "var(--surface-raised)",
                        border: "1px solid var(--line)"
                      }}
                    >
                      <p style={{ margin: "0 0 6px", color: "var(--text-secondary)", fontSize: "12.5px" }}>
                        {label}
                      </p>
                      <h3 style={{ margin: 0, color: "var(--text-primary)", fontSize: "15.5px" }}>
                        {value}
                      </h3>
                    </div>
                  ))}
                </div>
              </div>

              <div className="cases-panel" style={{ ...styles.panel, marginTop: "24px" }}>
                <div className="panel-header ev-panel-header" style={styles.panelHeader}>
                  <div>
                    <h3 style={{ margin: 0, color: "var(--text-primary)", fontSize: "17px" }}>
                      System Status
                    </h3>
                    <p style={{ margin: "4px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
                      Overview of application modules.
                    </p>
                  </div>
                </div>

                <div style={{ padding: "8px 24px 20px" }}>
                  {[
                    { name: "Frontend Application", frontend: true },
                    { name: "Backend API" },
                    { name: "MongoDB Database" },
                    { name: "AI Document Analysis" },
                    { name: "Evidence Decision Engine" }
                  ].map(({ name: item, frontend }, idx, arr) => {
                    const state = frontend ? "online" : apiStatus;
                    const badge =
                      state === "online"
                        ? { label: "Operational", bg: "rgba(16, 185, 129, 0.16)", color: "var(--success-text)", border: "1px solid rgba(52, 211, 153, 0.38)" }
                        : state === "offline"
                          ? { label: "Unreachable", bg: "rgba(244, 63, 94, 0.16)", color: "var(--danger-text)", border: "1px solid rgba(251, 113, 133, 0.38)" }
                          : { label: "Checking…", bg: "var(--accent-tint)", color: "var(--accent-soft-text)", border: "1px solid var(--line-strong)" };

                    return (
                    <div
                      key={item}
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "10px",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "15px 0",
                        borderBottom:
                          idx < arr.length - 1
                            ? "1px solid var(--line-soft)"
                            : "none"
                      }}
                    >
                      <strong style={{ color: "var(--text-body)", fontSize: "14px" }}>{item}</strong>
                      <span
                        style={{
                          padding: "5px 12px",
                          borderRadius: "999px",
                          fontSize: "12px",
                          fontWeight: 600,
                          background: badge.bg,
                          color: badge.color,
                          border: badge.border
                        }}
                      >
                        {badge.label}
                      </span>
                    </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {renderFooter()}
        </div>
      </main>
    </div>
  );
}

const statCardStyle = (accent) => {
  const palette = {
    indigo: "var(--line-strong)",
    emerald: "rgba(52, 211, 153, 0.32)",
    rose: "rgba(251, 113, 133, 0.32)",
    amber: "rgba(251, 191, 36, 0.32)"
  };

  return {
    padding: "20px 22px",
    borderRadius: "18px",
    background:
      "var(--surface-stat)",
    backdropFilter: "blur(14px)",
    border: `1px solid ${palette[accent] || "var(--line)"}`,
    boxShadow: "0 16px 34px -22px var(--shadow-color)"
  };
};

const iconBadgeStyle = (accent) => {
  const map = {
    indigo: { bg: "rgba(99, 102, 241, 0.2)", color: "var(--accent-soft-text)" },
  emerald: { bg: "rgba(16, 185, 129, 0.2)", color: "var(--success-text)" },
    rose: { bg: "rgba(244, 63, 94, 0.2)", color: "var(--danger-text)" },
    amber: { bg: "rgba(245, 158, 11, 0.2)", color: "var(--warning-text)" }
  };
  const chosen = map[accent] || map.indigo;

  return {
    width: "40px",
    height: "40px",
    borderRadius: "11px",
    display: "grid",
    placeItems: "center",
    background: chosen.bg,
    color: chosen.color,
    marginBottom: "14px"
  };
};

const statLabelStyle = {
  margin: "0 0 6px",
  fontSize: "13px",
  color: "var(--text-secondary)",
  fontWeight: 500
};

const statValueStyle = {
  margin: 0,
  fontSize: "29px",
  fontWeight: 700,
  color: "var(--text-primary)",
  letterSpacing: "-0.025em"
};

const pillCounterStyle = {
  padding: "6px 12px",
  borderRadius: "999px",
  fontSize: "12px",
  fontWeight: 600,
  color: "var(--accent-soft-text)",
  background: "var(--accent-tint-strong)",
  border: "1px solid var(--line-strong)"
};

const thStyle = {
  padding: "13px 18px",
  textAlign: "left",
  fontSize: "12px",
  fontWeight: 700,
  letterSpacing: "0.08em",
  color: "var(--text-secondary)",
  borderBottom: "1px solid var(--line-soft)",
  whiteSpace: "nowrap"
};

const tdStyle = {
  padding: "15px 18px",
  fontSize: "13.5px",
  color: "var(--text-body)",
  borderBottom: "1px solid var(--line-soft)",
  verticalAlign: "middle"
};

const trStyle = {
  transition: "background 0.18s ease"
};

const viewBtnStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
  padding: "6px 12px",
  borderRadius: "9px",
  border: "1px solid var(--line-strong)",
  background: "var(--accent-tint)",
  color: "var(--accent-soft-text)",
  fontSize: "12.5px",
  fontWeight: 600,
  cursor: "pointer",
  whiteSpace: "nowrap",
  transition: "all 0.18s ease"
};

export default App;