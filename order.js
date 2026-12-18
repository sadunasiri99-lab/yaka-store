export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return Response.json(
        { error: "Method not allowed" },
        { status: 405 }
      );
    }

    try {
      const { pid, quantity = 1 } = await request.json();

      if (!env.PANEL_API_KEY) {
        return Response.json(
          { error: "Missing PANEL_API_KEY" },
          { status: 500 }
        );
      }

      const response = await fetch(
        "https://panelstore.shop/api/v1/index.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${env.PANEL_API_KEY}`
          },
          body: JSON.stringify({
            action: "order",
            pid: Number(pid),
            quantity: Number(quantity)
          })
        }
      );

      const data = await response.json();
      return Response.json(data, { status: response.status });

    } catch (err) {
      return Response.json(
        { error: "API call failed", details: err.message },
        { status: 500 }
      );
    }
  }
};
