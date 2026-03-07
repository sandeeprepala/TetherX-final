import mongoose from "mongoose";
import dotenv from "dotenv";
import WorkflowTemplate from "./models/WorkflowTemplate.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI).then(async () => {
    console.log("Connected to DB.");

    await WorkflowTemplate.deleteMany({});

    const templates = [
        {
            name: "Full Checkup",
            stages: [
                { department: "Doctor", order: 1 },
                { department: "Lab", order: 2 },
                { department: "Doctor", order: 3 },
                { department: "Pharmacy", order: 4 },
                { department: "Billing", order: 5 }
            ]
        },
        {
            name: "Routine Checkup",
            stages: [
                { department: "Doctor", order: 1 },
                { department: "Pharmacy", order: 2 },
                { department: "Billing", order: 3 }
            ]
        }
    ];

    await WorkflowTemplate.insertMany(templates);
    console.log("Workflow templates inserted successfully!");
    process.exit();
}).catch(err => {
    console.error("DB connection error:", err);
    process.exit(1);
});
