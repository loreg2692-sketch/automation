"use strict";

const net = require("net");
const http = require("http");
const { spawn } = require("child_process");
const path = require("path");

const root = path.join(__dirname, "..");

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

/** Reserva un puerto temporal en 127.0.0.1 (evita EADDRINUSE con servidores viejos en 4173). */
function reserveEphemeralPort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      if (!addr || typeof addr === "string") {
        server.close(() =>
          reject(new Error("Puerto ephemeral no disponible")),
        );
        return;
      }
      const port = addr.port;
      server.close(() => resolve(port));
    });
  });
}

async function httpStatusOnce(urlString) {
  return await new Promise((resolve, reject) => {
    const req = http.get(urlString, (res) => {
      res.resume();
      resolve(res.statusCode);
    });
    req.on("error", reject);
    req.setTimeout(2000, () => {
      req.destroy(new Error("timeout http"));
    });
  });
}

async function waitReady(url, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const status = await httpStatusOnce(url);
      if (status === 200) return;
    } catch {
      /* reintentar */
    }
    await sleep(400);
  }
  throw new Error("Timeout esperando servidor HTTP -> " + url);
}

(async () => {
  const PORT = process.env.E2E_HTTP_PORT
    ? Number(process.env.E2E_HTTP_PORT)
    : await reserveEphemeralPort();
  const LOGIN_URL = `http://127.0.0.1:${PORT}/login.html`;
  const BASE_URL = `http://127.0.0.1:${PORT}`;

  const srv = spawn(
    process.platform === "win32" ? "npx.cmd" : "npx",
    ["http-server", "./test-app", "-p", String(PORT), "-c-1", "--silent"],
    { cwd: root, stdio: "pipe", shell: true },
  );

  let exitCode = 1;

  srv.stderr?.on("data", (chunk) => {
    process.stderr.write(chunk);
  });
  srv.stdout?.on("data", () => {});

  const onSrvError = (err) => {
    console.error("[run-ci]", err);
    exitCode = 1;
  };
  srv.on("error", onSrvError);

  try {
    await waitReady(LOGIN_URL, 45000);

    exitCode =
      (await new Promise((resolve) => {
        const test = spawn(
          process.platform === "win32" ? "npx.cmd" : "npx",
          ["cucumber-js", "-p", "p0"],
          {
            cwd: root,
            stdio: "inherit",
            shell: true,
            env: { ...process.env, CI: "true", BASE_URL },
          },
        );
        test.on("close", (code) => resolve(code ?? 1));
        test.on("error", () => resolve(1));
      })) ?? 1;
  } catch (err) {
    console.error(err);
    exitCode = 1;
  } finally {
    srv.removeListener("error", onSrvError);
    srv.kill();
    await sleep(400);
    process.exit(exitCode);
  }
})();
