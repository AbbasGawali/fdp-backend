import Record from "../model/record.model.js";

// Create a new financial record
export const createRecord = async (req, res) => {
    try {
        const { amount, type, category, date, note } = req.body;

        // Validation
        if (!amount || !type || !category) {
            return res.status(400).json({ msg: "Amount, type, and category are required" });
        }
        if (typeof amount !== 'number' || amount <= 0) {
            return res.status(400).json({ msg: "Amount must be a positive number" });
        }
        if (!['income', 'expense'].includes(type)) {
            return res.status(400).json({ msg: "Type must be either 'income' or 'expense'" });
        }
        const validCategories = ["salary", "freelance", "investment", "food", "rent", "utilities", "entertainment", "other"];
        if (!validCategories.includes(category)) {
            return res.status(400).json({ msg: "Invalid category" });
        }
        if (date && isNaN(Date.parse(date))) {
            return res.status(400).json({ msg: "Invalid date format" });
        }

        const record = await Record.create({
            amount,
            type,
            category,
            date: date || new Date(),
            note,
            createdBy: req.user.id
        });

        res.status(201).json(record);
    } catch (error) {
        console.error("Create record error:", error);
        res.status(500).json({ msg: "Internal server error" });
    }
};

// Get records for the authenticated user
export const getRecords = async (req, res) => {
    try {
        const { type, category, page = 1, limit = 10 } = req.query;

        // Validation for query params
        if (page && (isNaN(page) || page < 1)) {
            return res.status(400).json({ msg: "Page must be a positive number" });
        }
        if (limit && (isNaN(limit) || limit < 1 || limit > 100)) {
            return res.status(400).json({ msg: "Limit must be between 1 and 100" });
        }

        const filter = {};

        if (type) {
            if (!['income', 'expense'].includes(type)) {
                return res.status(400).json({ msg: "Type must be either 'income' or 'expense'" });
            }
            filter.type = type;
        }
        if (category) {
            const validCategories = ["salary", "freelance", "investment", "food", "rent", "utilities", "entertainment", "other"];
            if (!validCategories.includes(category)) {
                return res.status(400).json({ msg: "Invalid category" });
            }
            filter.category = category;
        }

        const skip = (page - 1) * limit;

        const records = await Record.find(filter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ date: -1 }); // Sort by date descending

        res.json(records);
    } catch (error) {
        console.error("Get records error:", error);
        res.status(500).json({ msg: "Internal server error" });
    }
};

// Update a record  
export const updateRecord = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        // Find the record and check ownership
        const record = await Record.findOne({ _id: id, createdBy: req.user.id });
        if (!record) {
            return res.status(404).json({ msg: "Record not found or not authorized" });
        }

        // Validation for updates
        if (updates.amount && (typeof updates.amount !== 'number' || updates.amount <= 0)) {
            return res.status(400).json({ msg: "Amount must be a positive number" });
        }
        if (updates.type && !['income', 'expense'].includes(updates.type)) {
            return res.status(400).json({ msg: "Type must be either 'income' or 'expense'" });
        }
        if (updates.category) {
            const validCategories = ["salary", "freelance", "investment", "food", "rent", "utilities", "entertainment", "other"];
            if (!validCategories.includes(updates.category)) {
                return res.status(400).json({ msg: "Invalid category" });
            }
        }
        if (updates.date && isNaN(Date.parse(updates.date))) {
            return res.status(400).json({ msg: "Invalid date format" });
        }

        const updatedRecord = await Record.findByIdAndUpdate(id, updates, { new: true });

        res.json(updatedRecord);
    } catch (error) {
        console.error("Update record error:", error);
        res.status(500).json({ msg: "Internal server error" });
    }
};

// Delete a record (only if owned by user)
export const deleteRecord = async (req, res) => {
    try {
        const { id } = req.params;

        // Find the record and check ownership
        const record = await Record.findOne({ _id: id, createdBy: req.user.id });
        if (!record) {
            return res.status(404).json({ msg: "Record not found or not authorized" });
        }

        await Record.findByIdAndDelete(id);
        res.json({ msg: "Record deleted successfully" });
    } catch (error) {
        console.error("Delete record error:", error);
        res.status(500).json({ msg: "Internal server error" });
    }
};

// Get summary of income and expenses
export const getSummary = async (req, res) => {
    try {
        // Aggregate total income and expense for the user
        const data = await Record.aggregate([
            { $match: {} },
            {
                $group: {
                    _id: "$type",
                    total: { $sum: "$amount" }
                }
            }
        ]);

        let income = 0, expense = 0;

        data.forEach(item => {
            if (item._id === "income") income = item.total;
            if (item._id === "expense") expense = item.total;
        });

        res.json({
            totalIncome: income,
            totalExpense: expense,
            netBalance: income - expense
        });
    } catch (error) {
        console.error("Get summary error:", error);
        res.status(500).json({ msg: "Internal server error" });
    }
};

// Get category-wise summary
export const categorySummary = async (req, res) => {
    try {
        // Aggregate total amount per category for the user
       const data = await Record.aggregate([
    {
        $group: {
            _id: "$category",
            total: { $sum: "$amount" }
        }
    }
]);

        res.json(data);
    } catch (error) {
        console.error("Category summary error:", error);
        res.status(500).json({ msg: "Internal server error" });
    }
};