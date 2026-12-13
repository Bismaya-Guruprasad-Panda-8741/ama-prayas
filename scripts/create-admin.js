
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";
import User from "../models/User.js";

async function askHidden(question) {
    if (!stdin.isTTY) {
        throw new Error("Run this script in an interactive terminal.");
    }

    stdout.write(question);
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");

    let password = "";

    try {
        await new Promise((resolve, reject) => {
            const onData = (key) => {
                if (key === "\u0003") {
                    reject(new Error("Cancelled."));
                    return;
                }

                if (key === "\r" || key === "\n") {
                    stdin.removeListener("data", onData);
                    resolve();
                    return;
                }

                if (key === "\u007f" || key === "\b") {
                    password = Array.from(password).slice(0, -1).join("");
                    return;
                }

                if (key >= " " && key !== "\u007f") {
                    password += key;
                }
            };

            stdin.on("data", onData);
        });
    } finally {
        stdin.setRawMode(false);
        stdin.pause();
        stdout.write("\n");
    }

    return password;
}

async function main() {
    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is missing.");
    }

    const rl = readline.createInterface({ input: stdin, output: stdout });

    let fullName;
    let email;

    try {
        fullName = (await rl.question("Admin full name: ")).trim();
        email = (await rl.question("Admin email: ")).trim().toLowerCase();
    } finally {
        rl.close();
    }

    if (!fullName || !email) {
        throw new Error("Name and email are required.");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        throw new Error("Invalid email address.");
    }

    const password = await askHidden("Admin password: ");
    const confirmation = await askHidden("Confirm password: ");

    if (password.length < 8 || password.length > 128) {
        throw new Error("Password must be 8–128 characters.");
    }

    if (password !== confirmation) {
        throw new Error("Passwords do not match.");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    // This is a one-time initial Admin bootstrap.
    const adminCount = await User.countDocuments({ role: "admin" });

    if (adminCount > 0) {
        throw new Error(
            "An Admin already exists. Initial bootstrap is not permitted."
        );
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new Error(
            "This email already belongs to an account. No account was modified."
        );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const admin = await User.create({
        fullName,
        email,
        passwordHash,
        role: "admin",
        isActive: true,
        sessionVersion: 0,
        preferredLanguage: "en",
    });

    console.log("\nAdmin account created successfully!");
    console.log("Name:", admin.fullName);
    console.log("Email:", admin.email);
    console.log("Role:", admin.role);
    console.log("Active:", admin.isActive);
    console.log("Session version:", admin.sessionVersion);
    console.log("ID:", admin._id.toString());
}

main()
    .catch((error) => {
        console.error("\nAdmin provisioning failed:", error.message);
        process.exitCode = 1;
    })
    .finally(async () => {
        await mongoose.disconnect();
    });
