import express from "npm:express"; // Deno 识别 npm 库的方式 [cite: 2026-01-18]
const app = express();
const port = Number(Deno.env.get("PORT")) || 3000;

// 1. 根路由响应：通过平台 503 健康检查 [cite: 2026-01-14]
app.get("/", (req, res) => {
    res.send("System Active (Deno Runtime)");
});

// 2. 节点自动重命名逻辑 - 2026-01-14 需求 [cite: 2026-01-14]
app.get("/sub", (req, res) => {
    const nodeName = `Node-${Math.floor(Math.random() * 899) + 100}`;
    const vless = `vless://uuid@yourdomain.com:443?encryption=none#${nodeName}`;
    // 使用 Deno 兼容的 Base64 转换
    const base64 = btoa(vless); 
    res.send(base64);
});

// 3. 启动监听 [cite: 2026-01-14]
app.listen(port, () => {
    console.log(`Deno 服务已启动，监听端口：${port}`);
});
