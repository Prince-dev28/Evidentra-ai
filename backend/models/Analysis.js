const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema(
    {
        case: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Case",
            required: true
        },

        decision: {
            type: String,
            enum: [
                "eligible",
                "ineligible",
                "insufficient_info"
            ],
            required: true
        },

        reasoning: {
            type: String,
            default: ""
        },

        evidenceDocumentIds: {
            type: [String],
            default: []
        },

        conflicts: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Analysis", analysisSchema);