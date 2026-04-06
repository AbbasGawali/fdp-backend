import mongoose, { mongo } from "mongoose";

const recordSchema = new mongoose.Schema({

    amount: {
        type: Number,
        required: true,
    },
    type: {
        type: String,
        enum: ["income", "expense"],
        required: true,
    },
    category: {
        type: String,
        required: true,
        enum: ["salary", "freelance", "investment", "food", "rent", "utilities", "entertainment", "other"]
    },
    date: {
        type: Date,
        required: true,
        default: Date.now,
    },
    note: {
        type: String,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    }
}, { timestamps: true });

const Record = new mongoose.model("Record", recordSchema);
export default Record;

