const User = require("../models/User.js");

// @desc    Get all users with Search, Sort, and Pagination
exports.getUsers = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        let query = {};
        if (req.query.search) {
            query.$or = [
                { name: { $regex: req.query.search, $options: "i" } },
                { email: { $regex: req.query.search, $options: "i" } }
            ];
        }

        let sortOrder = req.query.sort ? req.query.sort.split(',').join(' ') : "-createdAt";

        const users = await User.find(query)
            .sort(sortOrder)
            .skip(skip)
            .limit(limit)
            .select("-password");

        const totalUsers = await User.countDocuments(query);

        res.status(200).json({
            success: true,
            totalUsers,
            totalPages: Math.ceil(totalUsers / limit),
            currentPage: page,
            data: users
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};