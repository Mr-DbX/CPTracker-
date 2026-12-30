const http = require("node:http");

const HOST = "0.0.0.0";
const PORT = Number(process.env.PORT) || 8080;

/**
 * Lightweight, non-blocking HTTP health-check server for Render / UptimeRobot.
 * Responds 200 OK to GET and HEAD on "/" so Render sees the required port bind
 * immediately while the Discord client connects concurrently.
 */
function startHealthServer() {
    const server = http.createServer((req, res) => {
        const path = (req.url || "/").split("?")[0];
        const isHealthRequest = path === "/" && (req.method === "GET" || req.method === "HEAD");
        const isHead = req.method === "HEAD";

        if (isHealthRequest) {
            res.writeHead(200, {
                "Content-Type": "text/plain; charset=utf-8",
                "Cache-Control": "no-store"
            });
            res.end(isHead ? undefined : "OK");
            return;
        }

        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end(isHead ? undefined : "Not Found");
    });

    server.on("error", (err) => {
        console.error("❌ Health-check server error:", err);
    });

    server.listen(PORT, HOST, () => {
        console.log(`✅ Health-check server listening on http://${HOST}:${PORT}`);
    });

    return server;
}

module.exports = startHealthServer;
