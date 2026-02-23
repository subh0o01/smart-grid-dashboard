// 🔥 Firebase Config (YOUR PROJECT)
var firebaseConfig = {
  apiKey: "AIzaSyCcWCE48z_ePkGuYcQqykL-SAIW_cXW5VQ",
  databaseURL: "https://tifive-78865-default-rtdb.asia-southeast1.firebasedatabase.app"
};

firebase.initializeApp(firebaseConfig);
var db = firebase.database();

// ----------------- FETCH DATA -----------------
db.ref("energy_data").on("value", snap => {
  let t = snap.child("transformer_01/power").val() || 0;
  let h1 = snap.child("house_01/power").val() || 0;
  let h2 = snap.child("house_02/power").val() || 0;


});

db.ref("ml_status").on("value", snap => {
  let diff = snap.child("difference").val() || 0;
  let status = snap.child("status").val() || "--";
  let time = snap.child("timestamp").val() || "--";

  document.getElementById("difference").innerText = diff + " W";
  document.getElementById("statusText").innerText = status;
  document.getElementById("timestamp").innerText = time;

  let statusEl = document.getElementById("statusText");
  statusEl.className = status.includes("THEFT") ? "status-theft" : "status-normal";

  drawGauge(diff);
});

// ----------------- SEMI-CIRCLE GAUGE -----------------
function drawGauge(value) {
  const canvas = document.getElementById("gauge");
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const centerX = canvas.width / 2;
  const centerY = canvas.height;
  const radius = 120;

  // Background arc
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, Math.PI, 0);
  ctx.lineWidth = 15;
  ctx.strokeStyle = "#334155";
  ctx.stroke();

  // Value arc
  let maxVal = 5; // 5W max for demo
  let angle = Math.PI * (value / maxVal);
  angle = Math.min(angle, Math.PI);

  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, Math.PI, Math.PI + angle);
  ctx.strokeStyle = value < 1.8 ? "#22c55e" : "#ef4444";
  ctx.stroke();
}
