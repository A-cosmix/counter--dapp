const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("Web3 AI Scout Backend Running 🚀");
});

app.get("/api/project/:name", async (req, res) => {
  const projectName = req.params.name.toLowerCase();

  try {
    const response = await axios.get(
      `https://api.coingecko.com/api/v3/coins/${projectName}`
    );

    const data = response.data;

    res.json({
      name: data.name,
      symbol: data.symbol,
      score: Math.floor(Math.random() * 40) + 60,
      description: data.description.en.slice(0, 200),
      marketCap: data.market_data.market_cap.usd,
      price: data.market_data.current_price.usd,
      image: data.image.large,
      risk:
        data.market_cap_rank < 50
          ? "Low Risk"
          : data.market_cap_rank < 150
          ? "Medium Risk"
          : "High Risk"
    });
  } catch (error) {
    res.status(500).json({
      error: "Project not found"
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});