const path = require("path");
const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "10mb" }));
app.use(express.static(path.resolve(__dirname, "..")));

let pool = null;

async function getPool() {
  if (pool) return pool;
  if (!process.env.DB_HOST) return null;

  pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "alexandria",
    waitForConnections: true,
    connectionLimit: 10,
  });

  await pool.query(`
    CREATE TABLE IF NOT EXISTS workspaces (
      nickname VARCHAR(64) PRIMARY KEY,
      payload LONGTEXT NOT NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
  `);

  return pool;
}

// ALB 대상 그룹 상태 검사 엔드포인트
app.get("/health/live", (_req, res) => {
  res.status(200).json({ ok: true, service: "alexandria" });
});

// 닉네임별 서재 데이터 조회
app.get("/api/workspace/:nickname", async (req, res) => {
  try {
    const db = await getPool();
    if (!db) return res.status(503).json({ error: "DB_NOT_CONFIGURED" });

    const [rows] = await db.query(
      "SELECT payload FROM workspaces WHERE nickname = ?",
      [req.params.nickname]
    );
    if (rows.length === 0) return res.status(404).json({ error: "NOT_FOUND" });
    return res.json(JSON.parse(rows[0].payload));
  } catch (err) {
    console.error("GET workspace error:", err.message);
    return res.status(500).json({ error: "INTERNAL_ERROR" });
  }
});

// 닉네임별 서재 데이터 저장/업데이트
app.put("/api/workspace/:nickname", async (req, res) => {
  try {
    const db = await getPool();
    if (!db) return res.status(503).json({ error: "DB_NOT_CONFIGURED" });

    const payload = JSON.stringify(req.body || {});
    await db.query(
      `INSERT INTO workspaces (nickname, payload) VALUES (?, ?)
       ON DUPLICATE KEY UPDATE payload = VALUES(payload)`,
      [req.params.nickname, payload]
    );
    return res.json({ ok: true });
  } catch (err) {
    console.error("PUT workspace error:", err.message);
    return res.status(500).json({ error: "INTERNAL_ERROR" });
  }
});

app.listen(PORT, "127.0.0.1", () => {
  console.log(`ALEXANDRIA server listening on 127.0.0.1:${PORT}`);
});
