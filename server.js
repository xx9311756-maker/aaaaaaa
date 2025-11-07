// server.js - minimal REST API for DiscordChatMod
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let messages = [];
let profiles = {};

app.get("/", (req, res) => res.send("Minecraft Chat API działa 🟢"));

app.get("/messages", (req, res) => {
  res.json(messages.slice(-1000));
});

app.post("/messages", (req, res) => {
  const msg = {
    from: req.body.from || "Unknown",
    text: req.body.text || "",
    time: Date.now()
  };
  messages.push(msg);
  res.json({ ok: true });
});

app.get("/profiles", (req, res) => {
  res.json(Object.values(profiles));
});

app.post("/profiles", (req, res) => {
  const { name, status, server } = req.body;
  if (!name) return res.status(400).json({ error: "name required" });
  profiles[name] = { name, status: status || "unknown", server: server || "-" , lastActive: Date.now() };
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server działa na porcie " + PORT));
