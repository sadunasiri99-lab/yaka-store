export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "POST" && url.pathname === "/api/order") {
      try {
        const body = await request.json();
        const apiKey = env.PANEL_API_KEY;

        if (!apiKey) {
          return new Response(
            JSON.stringify({ success: false, error: "PANEL_API_KEY missing" }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }

        const formData = new URLSearchParams();
        formData.append("key", apiKey);
        formData.append("action", "order");
        formData.append("pid", String(body.pid || ""));
        formData.append("quantity", String(body.quantity || 1));

        const res = await fetch("https://panelstore.shop/api/v1/index.php", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: formData.toString()
        });

        const text = await res.text();
        return new Response(text, {
          status: res.status,
          headers: { "Content-Type": "application/json" }
        });
      } catch (err) {
        return new Response(
          JSON.stringify({ success: false, error: err.message }),
          { status: 500, headers: { "Content-Type": "application/json" } }
        );
      }
    }

    return env.ASSETS ? env.ASSETS.fetch(request) : new Response("Not found", { status: 404 });
  }
} ;// redeploy

