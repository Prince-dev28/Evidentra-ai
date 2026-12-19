const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const multer = require("multer");
const path = require("path");

dotenv.config();

const { makeDecision } = require("./services/decisionEngine");
const { analyzeDocuments } = require("./services/geminiService");

const connectDB = require("./config/db");
const { PDFParse } = require("pdf-parse");

const Case = require("./models/Case");
const Document = require("./models/Document");

// Authentication
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();

app.use(cors());
app.use(express.json());


// ==========================================
// AUTHENTICATION ROUTES
// ==========================================

app.use("/api/auth", authRoutes);


// ==========================================
// FILE UPLOAD CONFIGURATION
// ==========================================

const storage = multer.memoryStorage();

const upload = multer({
    storage,

    limits: {
        fileSize: 10 * 1024 * 1024,
        files: 30
    },

    fileFilter: (req, file, cb) => {
        const extension = path.extname(
            file.originalname
        ).toLowerCase();

        if (extension === ".pdf" || extension === ".txt") {
            cb(null, true);
        } else {
            cb(new Error("Only PDF and TXT files are allowed."));
        }
    }
});


// ==========================================
// HEALTH CHECK API
// ==========================================

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Evidentra AI Backend is running!"
    });
});


// ==========================================
// GET ALL CASES API
// PROTECTED
// ==========================================

app.get(
    "/api/cases",
    authMiddleware,
    async (req, res) => {

        try {

            const cases = await Case.find({
                user: req.userId
            })
                .sort({ createdAt: -1 })
                .lean();

            const caseIds = cases.map((item) => item._id);

            const documentCounts = await Document.aggregate([
                {
                    $match: {
                        user: new (require("mongoose").Types.ObjectId)(
                            req.userId
                        ),
                        case: { $in: caseIds }
                    }
                },
                {
                    $group: {
                        _id: "$case",
                        count: { $sum: 1 }
                    }
                }
            ]);

            const countMap = {};

            documentCounts.forEach((item) => {
                countMap[item._id.toString()] = item.count;
            });

            const formattedCases = cases.map((item) => ({
                id: item._id,
                caseId: item.caseId,
                question: item.question,
                status: item.status,
                createdAt: item.createdAt,
                updatedAt: item.updatedAt,

                documentCount:
                    countMap[item._id.toString()] || 0,

                evidenceAnalysis:
                    item.evidenceAnalysis || null,

                decision:
                    item.evidenceAnalysis?.finalDecision?.decision || null
            }));

            return res.status(200).json({
                success: true,
                totalCases: formattedCases.length,
                cases: formattedCases
            });

        } catch (error) {

            console.error("Get all cases error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to fetch cases."
            });

        }

    }
);


// ==========================================
// GET SINGLE CASE API
// PROTECTED
// ==========================================

app.get(
    "/api/cases/:caseId",
    authMiddleware,
    async (req, res) => {

        try {

            const { caseId } = req.params;

            const foundCase = await Case.findOne({
                caseId: caseId.trim(),
                user: req.userId
            }).lean();

            if (!foundCase) {
                return res.status(404).json({
                    success: false,
                    message: "Case not found."
                });
            }

            const documents = await Document.find({
                case: foundCase._id,
                user: req.userId
            })
                .select(
                    "documentId filename mimeType fileSize createdAt"
                )
                .lean();

            return res.status(200).json({

                success: true,

                case: {
                    id: foundCase._id,
                    caseId: foundCase.caseId,
                    question: foundCase.question,
                    status: foundCase.status,
                    createdAt: foundCase.createdAt,
                    updatedAt: foundCase.updatedAt,

                    evidenceAnalysis:
                        foundCase.evidenceAnalysis || null
                },

                documents

            });

        } catch (error) {

            console.error("Get single case error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to fetch case details."
            });

        }

    }
);


// ==========================================
// GET ALL DOCUMENTS API
// PROTECTED
// ==========================================

app.get(
    "/api/documents",
    authMiddleware,
    async (req, res) => {

        try {

            const documents = await Document.find({
                user: req.userId
            })
                .populate("case", "caseId question")
                .sort({ createdAt: -1 })
                .select("-extractedText")
                .lean();

            const formattedDocuments = documents.map((doc) => ({
                id: doc._id,
                documentId: doc.documentId,
                filename: doc.filename,
                mimeType: doc.mimeType,
                fileSize: doc.fileSize,
                uploadedAt: doc.createdAt,

                caseId: doc.case?.caseId || "Unknown",
                question: doc.case?.question || ""
            }));

            return res.status(200).json({

                success: true,

                totalDocuments: formattedDocuments.length,

                documents: formattedDocuments

            });

        } catch (error) {

            console.error("Get documents error:", error);

            return res.status(500).json({

                success: false,

                message: "Unable to fetch documents."

            });

        }

    }
);


// ==========================================
// DOCUMENT UPLOAD AND ANALYSIS API
// PROTECTED
// ==========================================

app.post(
    "/api/analyze",

    authMiddleware,

    upload.array("documents", 30),

    async (req, res) => {

        let savedCase = null;
        let savedDocuments = [];

        try {

            const { caseId, question } = req.body;
            const files = req.files;

            // Validate input
            if (!caseId?.trim() || !question?.trim()) {

                return res.status(400).json({
                    success: false,
                    message: "Case ID and question are required."
                });

            }

            if (!files || files.length === 0) {

                return res.status(400).json({
                    success: false,
                    message: "Please upload at least one document."
                });

            }

            // Check duplicate Case ID for this user
            const existingCase = await Case.findOne({
                caseId: caseId.trim(),
                user: req.userId
            });

            if (existingCase) {

                return res.status(409).json({
                    success: false,
                    message: "This Case ID already exists. Please use another ID."
                });

            }

            // Create case with logged-in user's ID
            savedCase = await Case.create({

                user: req.userId,

                caseId: caseId.trim(),

                question: question.trim(),

                status: "processing"

            });

            const extractedDocuments = [];

            // ======================================
            // EXTRACT TEXT FROM UPLOADED DOCUMENTS
            // ======================================

            for (let index = 0; index < files.length; index++) {

                const file = files[index];

                let extractedText = "";

                const extension = path.extname(
                    file.originalname
                ).toLowerCase();

                // TXT Extraction
                if (extension === ".txt") {

                    extractedText = file.buffer.toString("utf8");

                }

                // PDF Extraction
                else if (extension === ".pdf") {

                    const parser = new PDFParse({
                        data: file.buffer
                    });

                    try {

                        const result = await parser.getText();

                        extractedText = result.text.trim();

                    } finally {

                        await parser.destroy();

                    }

                }

                if (!extractedText.trim()) {

                    throw new Error(
                        `No readable text found in ${file.originalname}.`
                    );

                }

                extractedDocuments.push({

                    user: req.userId,

                    case: savedCase._id,

                    documentId: `D${index + 1}`,

                    filename: file.originalname,

                    mimeType: file.mimetype,

                    fileSize: file.size,

                    extractedText

                });

            }


            // ======================================
            // SAVE DOCUMENTS IN MONGODB
            // ======================================

            savedDocuments = await Document.insertMany(
                extractedDocuments
            );


            // ======================================
            // STEP 1: GEMINI DOCUMENT ANALYSIS
            // ======================================

            const documentAnalysis = await analyzeDocuments(
                question.trim(),
                savedDocuments
            );


            // ======================================
            // STEP 2: GENERATE FINAL DECISION
            // ======================================

            const decisionResult = makeDecision(
                documentAnalysis
            );


            // ======================================
            // STEP 3: COMBINE ANALYSIS RESULTS
            // ======================================

            const evidenceAnalysis = {

                documentAnalysis,

                finalDecision: decisionResult

            };

            console.log("\nFINAL DECISION:");

            console.log(
                JSON.stringify(decisionResult, null, 2)
            );


            // ======================================
            // STEP 4: SAVE ANALYSIS IN MONGODB
            // ======================================

            const updatedCase = await Case.findOneAndUpdate(

                {
                    _id: savedCase._id,
                    user: req.userId
                },

                {
                    evidenceAnalysis,
                    status: "completed"
                },

                {
                    returnDocument: "after"
                }

            );


            // ======================================
            // SUCCESS RESPONSE
            // ======================================

            return res.status(201).json({

                success: true,

                message: "Documents analyzed successfully!",

                case: {

                    id: updatedCase._id,

                    caseId: updatedCase.caseId,

                    question: updatedCase.question,

                    status: updatedCase.status

                },

                documents: savedDocuments.map((doc) => ({

                    id: doc.documentId,

                    filename: doc.filename,

                    mimeType: doc.mimeType,

                    fileSize: doc.fileSize,

                    extractedText: doc.extractedText

                })),

                evidenceAnalysis

            });

        } catch (error) {

            console.error(
                "Document processing error:",
                error
            );

            // Mark case as failed if processing fails
            if (savedCase) {

                try {

                    await Case.findOneAndUpdate(
                        {
                            _id: savedCase._id,
                            user: req.userId
                        },
                        {
                            status: "failed"
                        }
                    );

                } catch (dbError) {

                    console.error(
                        "Unable to update case status:",
                        dbError.message
                    );

                }

            }

            return res.status(500).json({

                success: false,

                message:
                    error.message || "Document processing failed.",

                caseId: savedCase?.caseId || null

            });

        }

    }

);


// ==========================================
// ERROR HANDLING MIDDLEWARE
// ==========================================

app.use((error, req, res, next) => {

    console.error("Server error:", error.message);

    const statusCode = 400;

    res.status(statusCode).json({

        success: false,

        message: error.message || "Something went wrong."

    });

});


// ==========================================
// START SERVER
// ==========================================

const PORT = process.env.PORT || 5000;

const startServer = async () => {

    try {

        await connectDB();

        app.listen(PORT, () => {

            console.log(
                `Evidentra AI backend running on port ${PORT}`
            );

        });

    } catch (error) {

        console.error(
            "Failed to start Evidentra AI:",
            error.message
        );

        process.exit(1);

    }

};

startServer();