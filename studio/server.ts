import { createServer } from "node:http";
import { loadConfig } from "../src/config";
import { runBloomAgent } from "../src/runtime/orchestrator";

const config = loadConfig("examples/mock.config.json");

const page = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Bloom Agent Kit Studio</title>
  <style>
    body { margin: 0; font-family: Inter, system-ui, sans-serif; background: #06120d; color: #dfffee; }
    main { max-width: 1100px; margin: 0 auto; padding: 32px; }
    textarea { width: 100%; min-height: 90px; background: #020806; color: #dfffee; border: 1px solid #1b6b4b; border-radius: 14px; padding: 16px; }
    button, select { background: #09f5a5; color: #00150d; border: 0; border-radius: 10px; padding: 10px 14px; font-weight: 700; }
    select { background: #0d2119; color: #dfffee; border: 1px solid #1b6b4b; }
    pre { background: #020806; border: 1px solid #12382a; border-radius: 14px; padding: 18px; overflow: auto; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  </style>
</head>
<body>
  <main>
    <h1>Bloom Agent Kit Studio</h1>
    <p>Local mock Studio for visualizing intent, planning, risk checks, simulated execution, and traces.</p>
    <textarea id="prompt">Find the best yield path for 1,000 USDC.</textarea>
    <p>
      <select id="pipeline">
        <option value="yield">Yield Strategy</option>
        <option value="rebalance">Portfolio Rebalance</option>
        <option value="tokenized-markets">Tokenized Markets</option>
        <option value="risk-review">Risk Review</option>
      </select>
      <button id="run">Run Workflow</button>
    </p>
    <div class="grid">
      <section><h2>Report</h2><pre id="report"></pre></section>
      <section><h2>Trace</h2><pre id="trace"></pre></section>
    </div>
  </main>
  <script>
    async function run() {
      const response = await fetch('/run', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          prompt: document.getElementById('prompt').value,
          pipeline: document.getElementById('pipeline').value
        })
      });
      const json = await response.json();
      document.getElementById('report').textContent = json.report + '\n\nRisk: ' + json.risk.level + ' (' + json.risk.score + '/100)';
      document.getElementById('trace').textContent = JSON.stringify(json.trace, null, 2);
    }
    document.getElementById('run').addEventListener('click', run);
    run();
  </script>
</body>
</html>`;

const server = createServer(async (request, response) => {
  if (request.method === "GET") {
    response.writeHead(200, { "content-type": "text/html" });
    response.end(page);
    return;
  }

  if (request.method === "POST" && request.url === "/run") {
    const chunks: Buffer[] = [];
    for await (const chunk of request) {
      chunks.push(Buffer.from(chunk));
    }

    const body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}") as {
      prompt?: string;
      pipeline?: string;
    };

    const result = runBloomAgent({
      prompt: body.prompt || "Find the best yield path for 1,000 USDC.",
      pipeline: body.pipeline,
      config
    });

    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify(result));
    return;
  }

  response.writeHead(404);
  response.end("Not found");
});

server.listen(3955, () => {
  console.log("Bloom Agent Kit Studio running at http://localhost:3955");
});
