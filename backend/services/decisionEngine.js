const makeDecision = (analysis) => {
    const documents = Array.isArray(analysis?.documents)
        ? analysis.documents
        : [];

    const conflicts = [];
    const missingInformation = [];

    // --------------------------------------------------
    // HELPER FUNCTIONS
    // --------------------------------------------------

    const normalize = (value) =>
        String(value || "").toLowerCase().trim();

    const getFacts = (doc) =>
        Array.isArray(doc.facts) ? doc.facts : [];

    const unique = (values) =>
        [...new Set(values.filter(Boolean))];

    const getDocumentId = (doc) =>
        String(doc.documentId || "").trim();

    const getStatus = (doc) =>
        normalize(doc.status);

    const getAuthority = (doc) =>
        normalize(doc.authority);

    const getDocumentType = (doc) =>
        normalize(doc.documentType);

    const isFinal = (doc) =>
        ["final", "approved", "corrected"].includes(getStatus(doc));

    const isOfficial = (doc) =>
        ["official", "government", "institutional"].includes(
            getAuthority(doc)
        );

    // Rank documents by status and authority.
    // Final documents take priority over drafts.
    // Official documents take priority within the same status.

    const getRank = (doc) => [
        isFinal(doc) ? 1 : 0,
        isOfficial(doc) ? 1 : 0
    ];

    const compareRank = (a, b) => {
        const rankA = getRank(a);
        const rankB = getRank(b);

        if (rankA[0] !== rankB[0]) {
            return rankA[0] - rankB[0];
        }

        return rankA[1] - rankB[1];
    };

    const getBestRankedDocuments = (docs) => {
        if (!docs.length) return [];

        const sorted = [...docs].sort(
            (a, b) => compareRank(b, a)
        );

        const bestRank = getRank(sorted[0]);

        return sorted.filter((doc) => {
            const rank = getRank(doc);

            return (
                rank[0] === bestRank[0] &&
                rank[1] === bestRank[1]
            );
        });
    };

    // --------------------------------------------------
    // EXTRACT INFORMATION FROM DOCUMENTS
    // --------------------------------------------------

    const extractCGPA = (statement) => {
        const text = String(statement || "");

        const patterns = [
            /minimum\s+cgpa\s*(?:must\s+be|of|is|:|>=|>|at\s+least)?\s*(\d+(?:\.\d+)?)/i,
            /cgpa\s*(?:must\s+be|of|is|:|>=|>|at\s+least)\s*(\d+(?:\.\d+)?)/i
        ];

        for (const pattern of patterns) {
            const match = text.match(pattern);

            if (match) {
                return Number(match[1]);
            }
        }

        return null;
    };

    const extractStudentCGPA = (statement) => {
        const text = String(statement || "");

        const patterns = [
            /cgpa\s*:\s*(\d+(?:\.\d+)?)/i,
            /cgpa\s*(?:is|of|=)\s*(\d+(?:\.\d+)?)/i
        ];

        for (const pattern of patterns) {
            const match = text.match(pattern);

            if (match) {
                return Number(match[1]);
            }
        }

        return null;
    };

    const extractBacklogs = (statement) => {
        const text = String(statement || "");

        const patterns = [
            /active\s+backlogs?\s*:\s*(\d+)/i,
            /active\s+backlogs?\s*(?:are|is|=)\s*(\d+)/i,
            /backlogs?\s*:\s*(\d+)/i
        ];

        for (const pattern of patterns) {
            const match = text.match(pattern);

            if (match) {
                return Number(match[1]);
            }
        }

        if (/zero\s+active\s+backlogs?|no\s+active\s+backlogs?/i.test(text)) {
            return 0;
        }

        return null;
    };

    // --------------------------------------------------
    // STEP 1: VALIDATE DOCUMENTS
    // --------------------------------------------------

    if (!documents.length) {
        return {
            decision: "insufficient_info",
            reasoning: "No documents were provided for analysis.",
            evidenceDocumentIds: [],
            conflicts: [],
            missingInformation: ["Required documents"]
        };
    }

    const validDocuments = documents.filter(
        (doc) => doc && getDocumentId(doc)
    );

    if (!validDocuments.length) {
        return {
            decision: "insufficient_info",
            reasoning: "No valid document IDs were found.",
            evidenceDocumentIds: [],
            conflicts: [],
            missingInformation: ["Valid document IDs"]
        };
    }

    // Only use IDs belonging to the supplied documents.

    const validDocumentIds = new Set(
        validDocuments.map(getDocumentId)
    );

    // --------------------------------------------------
    // STEP 2: HANDLE DOCUMENT CORRECTIONS
    // --------------------------------------------------

    const supersededIds = new Set();

    validDocuments.forEach((doc) => {
        const correctedId =
            doc.supersedesDocumentId ||
            doc.correctsDocumentId ||
            doc.replacesDocumentId;

        if (correctedId) {
            supersededIds.add(String(correctedId));
        }
    });

    const activeDocuments = validDocuments.filter(
        (doc) => !supersededIds.has(getDocumentId(doc))
    );

    // --------------------------------------------------
    // STEP 3: FIND PLACEMENT POLICIES
    // --------------------------------------------------

    const policies = activeDocuments.filter(
        (doc) => getDocumentType(doc) === "placement_policy"
    );

    if (!policies.length) {
        return {
            decision: "insufficient_info",
            reasoning: "No placement policy was found.",
            evidenceDocumentIds: [],
            conflicts: [],
            missingInformation: ["Placement policy"]
        };
    }

    // Prefer final policies, then official policies.

    const authoritativePolicies =
        getBestRankedDocuments(policies);

    // --------------------------------------------------
    // STEP 4: EXTRACT POLICY RULES
    // --------------------------------------------------

    const policyRules = [];

    authoritativePolicies.forEach((doc) => {
        getFacts(doc).forEach((fact) => {
            const category = normalize(fact.category);
            const statement = String(fact.statement || "");

            if (
                category !== "eligibility_rule" &&
                category !== "eligibility_criteria"
            ) {
                return;
            }

            const cgpa = extractCGPA(statement);

            if (cgpa !== null) {
                policyRules.push({
                    type: "cgpa",
                    value: cgpa,
                    documentId: getDocumentId(doc)
                });
            }

            if (
                /zero\s+active\s+backlogs?|no\s+active\s+backlogs?|active\s+backlogs?\s*(?:must\s+be|should\s+be|=|:)?\s*0/i.test(statement)
            ) {
                policyRules.push({
                    type: "backlogs",
                    value: 0,
                    documentId: getDocumentId(doc)
                });
            }
        });
    });

    // --------------------------------------------------
    // STEP 5: CHECK POLICY CONFLICTS
    // --------------------------------------------------

    const cgpaRules = policyRules.filter(
        (rule) => rule.type === "cgpa"
    );

    const backlogRules = policyRules.filter(
        (rule) => rule.type === "backlogs"
    );

    const uniqueCGPA = unique(
        cgpaRules.map((rule) => rule.value)
    );

    const uniqueBacklogs = unique(
        backlogRules.map((rule) => rule.value)
    );

    if (uniqueCGPA.length > 1) {
        conflicts.push(
            "Authoritative policies contain conflicting minimum CGPA requirements."
        );
    }

    if (uniqueBacklogs.length > 1) {
        conflicts.push(
            "Authoritative policies contain conflicting backlog requirements."
        );
    }

    if (conflicts.length > 0) {
        return {
            decision: "insufficient_info",
            reasoning: "The authoritative placement policies contain conflicting eligibility requirements.",
            evidenceDocumentIds: unique(
                authoritativePolicies.map(getDocumentId)
            ).filter((id) => validDocumentIds.has(id)).slice(0, 5),
            conflicts,
            missingInformation: []
        };
    }

    if (!cgpaRules.length) {
        missingInformation.push("Minimum CGPA requirement");
    }

    if (!backlogRules.length) {
        missingInformation.push("Active backlog requirement");
    }

    if (missingInformation.length > 0) {
        return {
            decision: "insufficient_info",
            reasoning: "The placement policy does not contain all required eligibility conditions.",
            evidenceDocumentIds: unique(
                authoritativePolicies.map(getDocumentId)
            ).filter((id) => validDocumentIds.has(id)).slice(0, 5),
            conflicts,
            missingInformation
        };
    }

    const minimumCGPA = cgpaRules[0].value;
    const maximumBacklogs = backlogRules[0].value;

    // --------------------------------------------------
    // STEP 6: FIND STUDENT RECORDS
    // --------------------------------------------------

    const academicDocuments = activeDocuments.filter(
        (doc) => getDocumentType(doc) === "academic_record"
    );

    const backlogDocuments = activeDocuments.filter(
        (doc) => getDocumentType(doc) === "backlog_status_certificate"
    );

    const academicRecords = [];

    academicDocuments.forEach((doc) => {
        getFacts(doc).forEach((fact) => {
            if (
                normalize(fact.category) !== "academic_performance"
            ) {
                return;
            }

            const value = extractStudentCGPA(fact.statement);

            if (value !== null) {
                academicRecords.push({
                    value,
                    documentId: getDocumentId(doc),
                    authority: getAuthority(doc),
                    status: getStatus(doc),
                    document: doc
                });
            }
        });
    });

    const backlogRecords = [];

    backlogDocuments.forEach((doc) => {
        getFacts(doc).forEach((fact) => {
            if (
                normalize(fact.category) !== "backlog_status"
            ) {
                return;
            }

            const value = extractBacklogs(fact.statement);

            if (value !== null) {
                backlogRecords.push({
                    value,
                    documentId: getDocumentId(doc),
                    authority: getAuthority(doc),
                    status: getStatus(doc),
                    document: doc
                });
            }
        });
    });

    // --------------------------------------------------
    // STEP 7: RESOLVE CONFLICTING RECORDS
    // --------------------------------------------------

    const resolveRecords = (records, fieldName) => {
        if (!records.length) {
            return null;
        }

        const bestRecords = getBestRankedDocuments(
            records.map((record) => record.document)
        );

        const bestIds = new Set(
            bestRecords.map(getDocumentId)
        );

        const candidates = records.filter(
            (record) => bestIds.has(record.documentId)
        );

        const uniqueValues = unique(
            candidates.map((record) => record.value)
        );

        if (uniqueValues.length > 1) {
            conflicts.push(
                `Equally authoritative documents contain conflicting ${fieldName} values.`
            );

            return null;
        }

        return candidates[0];
    };

    const selectedAcademic = resolveRecords(
        academicRecords,
        "CGPA"
    );

    const selectedBacklogs = resolveRecords(
        backlogRecords,
        "backlog status"
    );

    // --------------------------------------------------
    // STEP 8: CHECK MISSING INFORMATION
    // --------------------------------------------------

    if (academicRecords.length === 0) {
        missingInformation.push("Student CGPA");
    } else if (!selectedAcademic) {
        missingInformation.push("Verified student CGPA");
    }

    if (backlogRecords.length === 0) {
        missingInformation.push("Student active backlog status");
    } else if (!selectedBacklogs) {
        missingInformation.push("Verified student backlog status");
    }

    if (
        missingInformation.length > 0 ||
        conflicts.length > 0
    ) {
        const evidence = unique([
            ...authoritativePolicies.map(getDocumentId),
            ...academicRecords.map((record) => record.documentId),
            ...backlogRecords.map((record) => record.documentId)
        ]).filter((id) => validDocumentIds.has(id));

        return {
            decision: "insufficient_info",
            reasoning: "The available evidence is incomplete or contains unresolved conflicts.",
            evidenceDocumentIds: evidence.slice(0, 5),
            conflicts,
            missingInformation
        };
    }

    // --------------------------------------------------
    // STEP 9: EVALUATE ELIGIBILITY
    // --------------------------------------------------

    const cgpaPassed =
        selectedAcademic.value >= minimumCGPA;

    const backlogsPassed =
        selectedBacklogs.value <= maximumBacklogs;

    const decision =
        cgpaPassed && backlogsPassed
            ? "eligible"
            : "ineligible";

    // --------------------------------------------------
    // STEP 10: SELECT MINIMUM SUFFICIENT EVIDENCE
    // --------------------------------------------------

    const cgpaPolicy = cgpaRules[0];
    const backlogPolicy = backlogRules[0];

    const requiredEvidence = [
        cgpaPolicy.documentId,
        backlogPolicy.documentId,
        selectedAcademic.documentId,
        selectedBacklogs.documentId
    ];

    const evidenceDocumentIds = unique(
        requiredEvidence
    )
        .filter((id) => validDocumentIds.has(id))
        .slice(0, 5);

    // Safety validation.

    if (
        evidenceDocumentIds.length !==
        unique(requiredEvidence).length
    ) {
        return {
            decision: "insufficient_info",
            reasoning: "Some required evidence documents could not be validated.",
            evidenceDocumentIds,
            conflicts: [],
            missingInformation: ["Valid supporting evidence"]
        };
    }

    // --------------------------------------------------
    // STEP 11: GENERATE REASONING
    // --------------------------------------------------

    const reasoning = `
Student CGPA: ${selectedAcademic.value}
Minimum required CGPA: ${minimumCGPA}
CGPA condition: ${cgpaPassed ? "Passed" : "Failed"}

Active backlogs: ${selectedBacklogs.value}
Maximum allowed active backlogs: ${maximumBacklogs}
Backlog condition: ${backlogsPassed ? "Passed" : "Failed"}

Final decision: ${decision.toUpperCase()}
    `.trim();

    // --------------------------------------------------
    // STEP 12: RETURN FINAL DECISION
    // --------------------------------------------------

    return {
        decision,
        reasoning,
        evidenceDocumentIds,
        conflicts: [],
        missingInformation: []
    };
};

module.exports = { makeDecision };