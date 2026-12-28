const url = $request.url;

if (typeof $response === "undefined") {
  const headers = { ...$request.headers };
  for (const key of Object.keys(headers)) {
    if (/^if-(?:none-match|modified-since)$/i.test(key)) delete headers[key];
  }
  headers["Cache-Control"] = "no-cache";

  const cleanUrl = url
    .replace(/([?&])(?:baset|basefullversion)=[^&]*&?/gi, "$1")
    .replace(/[?&]$/, "")
    .replace("?&", "?");

  $done({ url: cleanUrl, headers });
} else {
  let body = $response.body;

  if (body && !body.startsWith("BSDIFF40")) {
    const match = body.match(/<script\b[^>]*\bnonce=["']([^"']+)["']/i);
    const nonce = match ? ` nonce="${match[1]}"` : "";
    const style = `<style${nonce}>[class$="ad_container"]{display:none!important}</style>`;
    body = body.replace(/<\/head>/i, style + "</head>");
  }

  $done({ body });
}
