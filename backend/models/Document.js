const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },

        case: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Case",
            required: true
        },

        documentId: {
            type: String,
            required: true
        },

        filename: {
            type: String,
            required: true
        },

        mimeType: {
            type: String
        },

        fileSize: {
            type: Number
        },

        extractedText: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

documentSchema.index(
    { case: 1, documentId: 1 },
    { unique: true }
);

module.exports = mongoose.model("Document", documentSchema);