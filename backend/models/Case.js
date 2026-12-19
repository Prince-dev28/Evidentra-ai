const mongoose = require("mongoose");

const caseSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },

        caseId: {
            type: String,
            required: true,
            trim: true
        },

        question: {
            type: String,
            required: true,
            trim: true
        },

        evidenceAnalysis: {
            type: mongoose.Schema.Types.Mixed,
            default: null
        },

        status: {
            type: String,
            enum: ["pending", "processing", "completed", "failed"],
            default: "pending"
        }
    },
    {
        timestamps: true
    }
);

// Case IDs are unique per user, not globally.
caseSchema.index(
    { user: 1, caseId: 1 },
    { unique: true }
);

module.exports = mongoose.model("Case", caseSchema);