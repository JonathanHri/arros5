// main.js
// Ce fichier récupère les données du serveur local puis met à jour les jauges et le graphe

window.createUI();

async function updateUI() {
  try {
    // On récupère les données depuis notre serveur local
    // qui lui-même interroge l'API du collègue
    const res = await fetch("http://localhost:3000/api/sensors");
    const data = await res.json();

    /* ===== HUMIDITÉ ===== */
    if (data.humidity !== null && data.humidity !== undefined) {
      const h = Math.max(0, Math.min(100, Number(data.humidity)));
      document.getElementById("gaugeHum").style.setProperty("--v", h);
      document.getElementById("valHum").textContent = h + "%";
      document.getElementById("stateHum").textContent = "Reçu";
    }

    /* ===== TEMPÉRATURE ===== */
    if (data.temperature !== null && data.temperature !== undefined) {
      const t = Number(data.temperature);

      // Conversion en pourcentage pour remplir la jauge
      const percent = Math.max(0, Math.min(100, (t / 50) * 100));

      document.getElementById("gaugeTemp").style.setProperty("--v", percent);
      document.getElementById("valTemp").textContent = t + "°C";
      document.getElementById("stateTemp").textContent = "Reçu";
    }

    /* ===== BATTERIE ===== */
    if (data.battery !== null && data.battery !== undefined) {
      const b = Math.max(0, Math.min(100, Number(data.battery)));
      document.getElementById("gaugeBatt").style.setProperty("--v", b);
      document.getElementById("valBatt").textContent = b + "%";
      document.getElementById("stateBatt").textContent = "Reçu";
    }

    /* ===== DÉBIT D'EAU ===== */
    if (data.flow !== null && data.flow !== undefined) {
      const f = Math.max(0, Math.min(100, Number(data.flow)));
      document.getElementById("gaugeFlow").style.setProperty("--v", f);
      document.getElementById("valFlow").textContent = f + " L/min";
      document.getElementById("stateFlow").textContent = "Reçu";
    }

    /* ===== POURCENTAGE ===== */
    if (data.pourcentage !== null && data.pourcentage !== undefined) {
      const p = Math.max(0, Math.min(100, Number(data.pourcentage)));
      document.getElementById("gaugePourc").style.setProperty("--v", p);
      document.getElementById("valPourc").textContent = p + "%";
      document.getElementById("statePourc").textContent = "Reçu";
    }

    /* ===== GRAPHE ===== */
    window.uiChartPush(
      data.humidity,
      data.temperature,
      data.battery,
      data.flow,
      data.pourcentage
    );

  } catch (err) {
    console.error("Erreur récupération données :", err);
  }
}

// Mise à jour immédiate puis toutes les 2 secondes
updateUI();
setInterval(updateUI, 2000);