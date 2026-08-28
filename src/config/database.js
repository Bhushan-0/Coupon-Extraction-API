const mongoose = require("mongoose");
const env = require("./env");

const connectMongo = async () => {
	try {
		// newer MongoDB Node drivers no longer accept useNewUrlParser/useUnifiedTopology
		await mongoose.connect(env.mongoUri);
		console.log("MongoDB connected");
	} catch (error) {
		console.error("MongoDB connection error:", error);
		process.exit(1);
	}
};

module.exports = connectMongo;
