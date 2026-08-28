const app = require("./app");
const env = require("./config/env");
const connectMongo = require("./config/database");

const startServer = async() => {
    try {
        await connectMongo();

        app.listen(env.port, () => {
            console.log(`API running on http://localhost:${env.port}`);
            console.log(`Swagger docs available at http://localhost:${env.port}/api-docs`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();