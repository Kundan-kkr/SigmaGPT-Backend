import dns from "dns";
dns.setServers([
    "1.1.1.1",
    "8.8.8.8"
]);
if (dns.setDefaultResultOrder) {
    dns.setDefaultResultOrder("ipv4first");
}

import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";

const app = express();
const PORT = 8080;

app.use(express.json());

app.use(cors({
  origin: [
    "http://localhost:5173/",  // vite Local development host
    "https://sigma-gpt-frontend-ochre.vercel.app/"   // production host
  ]
}));

app.use("/api", chatRoutes);

app.listen(PORT, () => {
    console.log(`server running on ${PORT}`);
    connectDB();
});

const connectDB = async() => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Connected with Database!");
    } catch(err) {
        console.log("Failed to connect with Db", err);
    }
}


/*
app.post("/test", async (req, res) => {
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            contents: [
                {
                    role: "user",
                    parts: [
                        {
                            text: req.body.message
                        }
                    ]
                }
            ]
        })
    };
    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
            options
        );
        const data = await response.json();
        console.log(data.candidates[0].content.parts[0].text);
        //console.log(data);
       // res.send(data);
        res.send(data.candidates[0].content.parts[0].text);
    }
    catch(err) {
        console.log(err);
    }
});  */