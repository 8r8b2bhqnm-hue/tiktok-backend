const express = require("express");
const axios = require("axios");
const mongoose = require("mongoose");
const cors = require("cors");
const History = require("./models/History");

const app = express();
app.use(cors());
app.use(express.json());

// Connect ke MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Endpoint download TikTok
app.post("/download", async (req, res) => {
  const { url } = req.body;
  if (!url) return res.json({ error: "URL kosong" });

  try {
    const r = await axios.get(
      `https://tikwm.com/api/?url=${encodeURIComponent(url)}`
    );
    const d = r.data.data;

    // Simpan history
    await History.create({
      url,
      author: d.author.nickname,
      title: d.title,
      video: d.play
    });

    res.json({
      video: d.play,
      author: d.author.nickname,
      title: d.title
    });
  } catch {
    res.json({ error: "Gagal ambil video" });
  }
});

// Endpoint history
app.get("/history", async (req, res) => {
  const data = await History.find().sort({ createdAt: -1 }).limit(20);
  res.json(data);
});

// Start server
app.listen(3000, () => console.log("API READY"));