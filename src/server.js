const app = require("./app");
const connectMongo = require("./config/database");

let isConnected = false;

const handler = async (req, res) => {
    try {
        if (!isConnected) {
            await connectMongo();
            isConnected = true;
        }

        return app(req, res);
    } catch (error) {
        console.error("Failed to connect to MongoDB:", error);

        return res.status(500).json({
            success: false,
            message: "Database connection failed",
            data: null
        });
    }
};

module.exports = handler;