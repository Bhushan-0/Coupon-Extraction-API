// const app = require("./app");
// const connectMongo = require("./config/database");

// let isConnected = false;

// const handler = async (req, res) => {
//     try {
//         if (!isConnected) {
//             await connectMongo();
//             isConnected = true;
//         }

//         return app(req, res);
//     } catch (error) {
//         console.error("Failed to connect to MongoDB:", error);

//         return res.status(500).json({
//             success: false,
//             message: "Database connection failed",
//             data: null
//         });
//     }
// };

// module.exports = handler;


const app = require("./app");
const connectMongo = require("./config/database");

const PORT = process.env.PORT || 3000;

const startServer = async() => {
    try {
        await connectMongo();
        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log(`Swagger: http://localhost:${PORT}/api-docs`);
        });
    } catch (error) {
        console.error("Failed to connect to MongoDB:", error);
        process.exit(1);
    }
};

startServer();