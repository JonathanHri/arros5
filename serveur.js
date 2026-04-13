// serveur.js
// Ce serveur sert de relais entre le frontend et l'API distante du collègue

const express = require("express");
const axios = require("axios");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

// Autorise le frontend à communiquer avec ce serveur
app.use(cors());

// Permet de lire le JSON envoyé dans les requêtes POST
app.use(express.json());

// Sert les fichiers frontend (HTML, CSS, JS)
app.use(express.static(__dirname));

/*
  API distante du collègue
  /data        -> récupération des valeurs capteurs
  /data/sensor -> envoi des commandes du controller
*/
const COLLEAGUE_DATA_URL = "http://46.101.76.48:3000/data";
const COLLEAGUE_SENSOR_URL = "http://46.101.76.48:3000/data/sensor";

/*
  Route utilisée par main.js pour récupérer les données du collègue
*/
app.get("/api/sensors", async (req, res) => {
  try {
    const response = await axios.get(COLLEAGUE_DATA_URL);
    const raw = response.data;

    // Normalisation pour sécuriser les données envoyées au frontend
    const sensorData = {
      humidity: raw.humidity ?? 0,
      temperature: raw.temperature ?? 0,
      battery: raw.battery ?? 0,
      flow: raw.flow ?? 0,
      pourcentage: raw.pourcentage ?? 0
    };

    res.json(sensorData);

  } catch (error) {
    console.error("Erreur récupération API collègue :", error.message);

    res.status(500).json({
      error: "Impossible de récupérer les données de l'API distante"
    });
  }
});

/*
  Route utilisée par web.js pour envoyer le mode AUTO/MANUEL
*/
app.post("/api/controller/mode", async (req, res) => {
  try {
    const { mode } = req.body;

    const response = await axios.post(COLLEAGUE_SENSOR_URL, {
      mode: mode
    });

    res.json({
      success: true,
      sent: { mode },
      distantResponse: response.data
    });

  } catch (error) {
    console.error("Erreur envoi mode :", error.message);

    res.status(500).json({
      success: false,
      error: "Impossible d'envoyer le mode à l'API distante"
    });
  }
});

/*
  Route utilisée par web.js pour envoyer l'état ON/OFF de la pompe
*/
app.post("/api/controller/pump", async (req, res) => {
  try {
    const { pump } = req.body;

    const response = await axios.post(COLLEAGUE_SENSOR_URL, {
      pump: pump
    });

    res.json({
      success: true,
      sent: { pump },
      distantResponse: response.data
    });

  } catch (error) {
    console.error("Erreur envoi pompe :", error.message);

    res.status(500).json({
      success: false,
      error: "Impossible d'envoyer la pompe à l'API distante"
    });
  }
});

/*
  Route principale : ouvre le site
*/
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "interface_web.html"));
});

/*
  Lancement du serveur
*/
app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});