import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo and atlas endpoints on 127.0.0.1", async () => {
  const server = criarServidor();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const addr = server.address() as { port: number };
  const base = `http://127.0.0.1:${addr.port}`;
  try {
    const health = await (await fetch(`${base}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara1077", porta: 10770 });
    const demo = await (await fetch(`${base}/api/demo`)).json();
    assert.equal(demo.count, 6);
    assert.equal(demo.oldest, "Vale Verde Bridge");
    const page = await (await fetch(`${base}/`)).text();
    assert.ok(page.includes("ARA 1077"));
    const post = await fetch(`${base}/api/atlas`, { method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ bridges: [{ name: "X", river: "R", region: "N", year: 2000, length_m: 10, condition: "poor", x: 5, y: 5 }] }) });
    assert.equal(post.status, 200);
    assert.equal((await post.json()).bridges[0].age_years, 26);
    const bad = await fetch(`${base}/api/atlas`, { method: "POST", body: "{}" });
    assert.equal(bad.status, 400);
  } finally {
    server.close();
  }
});
