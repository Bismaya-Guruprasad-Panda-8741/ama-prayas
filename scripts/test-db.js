import nextEnv from "@next/env";

const { loadEnvConfig } = nextEnv;

loadEnvConfig(process.cwd());

async function testConnection() {
    let mongoose;

    try {
        const mongooseModule = await import("mongoose");
        mongoose = mongooseModule.default;

        const { default: connectDB } = await import("../lib/mongodb.js");

        await connectDB();

        console.log("SUCCESS: MongoDB Atlas connected!");
        console.log("Database:", mongoose.connection.name);
    } catch (error) {
    console.error("FAILED: MongoDB connection failed.");
    console.error("Error name:", error.name);
    console.error("Error code:", error.code);
    console.error("Message:", error.message);

    if (error.reason?.servers) {
        for (const [host, server] of error.reason.servers) {
            console.error("Server:", host);
            console.error("Server error:", server.error?.message);
        }
    }

    process.exitCode = 1;
}finally {
        if (mongoose) {
            await mongoose.disconnect();
        }
    }
}

testConnection();