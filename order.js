export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { pid, quantity = 1 } = req.body || {};
  const apiKey = process.env.PANEL_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: "Missing PANEL_API_KEY in Vercel environment variables" });
  }

  try {
    const response = await fetch("https://panelstore.shop/api/v1/index.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        action: "order",
        pid: Number(pid),
        quantity: Number(quantity)
      })
    });

    const data = await response.json();
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: "API call failed", details: err.message });
  }
}
