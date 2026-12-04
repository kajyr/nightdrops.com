const PDF_NAME = "Carlo-Panzi-CV.pdf";
const PLAUSIBLE_ENDPOINT = "https://plausible.nightdrops.com/api/event";

// A PDF can't run the Plausible script, so the pageview is sent from here.
async function trackPageview(request, ip) {
  // Count /cv and /cv/ as the same page, keeping any UTM tags.
  const url = new URL(request.url);
  url.pathname = config.path;

  try {
    await fetch(PLAUSIBLE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": request.headers.get("user-agent") || "",
        // Plausible is behind Cloudflare: this header wins over the proxy's own.
        "X-Plausible-IP": ip,
      },
      body: JSON.stringify({
        name: "pageview",
        domain: "nightdrops.com",
        url: url.href,
        referrer: request.headers.get("referer"),
      }),
    });
  } catch (error) {
    console.error("Plausible pageview failed", error);
  }
}

export default async (request, context) => {
  const pdf = await fetch(new URL(`/${PDF_NAME}`, request.url));
  if (!pdf.ok) return new Response("CV not available", { status: 502 });

  if (request.method === "GET" && context.deploy.context === "production") {
    context.waitUntil(trackPageview(request, context.ip));
  }

  return new Response(pdf.body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${PDF_NAME}"`,
      "Cache-Control": "no-cache",
    },
  });
};

export const config = { path: "/cv" };
