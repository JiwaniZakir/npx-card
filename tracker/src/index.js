export default {
  async fetch(request, env) {
    const url    = new URL(request.url);
    const origin = request.headers.get("Origin") || "*";

    const headers = {
      "Access-Control-Allow-Origin": origin,
      "Content-Type": "application/json",
    };

    // ── /track?action=<action> ───────────────────────────────────────────────
    if (url.pathname === "/track") {
      const action = (url.searchParams.get("action") || "unknown")
        .replace(/[^a-z]/g, ""); // sanitise
      const today  = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

      // Total runs
      const total = parseInt(await env.TRACKER.get("total_runs") || "0") + 1;
      await env.TRACKER.put("total_runs", String(total));

      // Daily runs (kept 90 days)
      const dailyKey = `daily_${today}`;
      const daily = parseInt(await env.TRACKER.get(dailyKey) || "0") + 1;
      await env.TRACKER.put(dailyKey, String(daily), { expirationTtl: 86400 * 90 });

      // Per-action count
      if (action !== "load") {
        const aKey = `action_${action}`;
        const aCount = parseInt(await env.TRACKER.get(aKey) || "0") + 1;
        await env.TRACKER.put(aKey, String(aCount));
      }

      return new Response(JSON.stringify({ ok: true, total }), { headers });
    }

    // ── /stats ────────────────────────────────────────────────────────────────
    if (url.pathname === "/stats") {
      const today   = new Date().toISOString().slice(0, 10);
      const total   = parseInt(await env.TRACKER.get("total_runs") || "0");
      const todayN  = parseInt(await env.TRACKER.get(`daily_${today}`) || "0");

      const actions = {};
      for (const a of ["meeting", "email", "linkedin", "x", "web", "exit"]) {
        actions[a] = parseInt(await env.TRACKER.get(`action_${a}`) || "0");
      }

      return new Response(
        JSON.stringify({ total, today: todayN, actions }, null, 2),
        { headers }
      );
    }

    return new Response(JSON.stringify({ error: "not found" }), { status: 404, headers });
  },
};
