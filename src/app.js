require("dotenv").config();

const express = require("express");
const app = express();

const { sequelize } = require("./db/models");

const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

// ================= SECURITY =================
app.use(
  helmet({
    crossOriginResourcePolicy: false,
    contentSecurityPolicy: false,
  })
);

// ================= RATE LIMIT =================
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      message: "Terlalu banyak request, coba lagi nanti.",
    },
  })
);

// ================= CORS =================
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// ================= BODY PARSER =================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================= STATIC =================
app.use(express.static("public"));

// ================= LOGGER =================
const logMiddleware = require("./middlewares/logMiddleware/logMiddleware.js");
app.use(logMiddleware);

// ================= HEALTH CHECK =================
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    message: "API sehat",
    timestamp: new Date(),
  });
});

// ================= ROUTES =================
app.use("/api/admin", require("./modules/admin/routes.js"));
app.use("/api/guru", require("./modules/guru/routes.js"));
app.use("/api/siswa", require("./modules/siswa/routes.js"));
app.use("/api/mapel", require("./modules/mapel/routes.js"));
app.use("/api/absensi", require("./modules/absensi/routes.js"));
app.use("/api/jadwal", require("./modules/jadwal/routes.js"));
app.use("/api/nilai", require("./modules/nilai/routes.js"));
app.use("/api/pengumuman", require("./modules/pengumuman/routes.js"));
app.use("/api/kelas", require("./modules/kelas/routes.js"));
app.use("/api/tugas", require("./modules/tugas/routes.js"));
app.use("/api/tagihan", require("./modules/tagihan/routes.js"));
app.use("/api/pembayaran", require("./modules/pembayaran/routes.js"));
app.use("/api/dashboard", require("./modules/dashboard/routes.js"));
app.use("/api/logs", require("./modules/systemlog/routes.js"));
app.use("/api/search", require("./modules/search/routes.js"));
app.use("/api/settings", require("./modules/setting/routes.js"));
app.use("/api/notifications", require("./modules/notification/routes.js"));
app.use("/api/pendaftaran", require("./modules/pendaftaran/routes.js"));
app.use("/api/indoregion", require("./modules/indoregion/routes.js"));

// ================= AUTH =================
app.use("/login", require("./modules/auth/routes.js"));

// ================= ROOT =================
app.get("/", (req, res) => {
  res.json({
    status: "UP",
    message: "API Sekolah Running",
    version: "1.0.0",
  });
});

// ================= ERROR HANDLER =================
const { error: errorResponse } = require("./utils/response.js");

app.use((err, req, res, next) => {
  console.error("ERROR:", err);
  return errorResponse(
    res,
    err.message || "Internal Server Error",
    err.status || 500
  );
});

// ================= START SERVER =================
async function startServer() {
  try {
    await sequelize.authenticate();

    console.log("=================================");
    console.log("Database Connected Successfully");
    console.log("=================================");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`http://0.0.0.0:${PORT}`);
      console.log("=================================");
    });

  } catch (err) {
    console.error("Database connection failed:", err);
  }
}

startServer();