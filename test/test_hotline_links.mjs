import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

// Support menus in the chat page render a "Hotline" link. A phone number in
// `href` without the `tel:` scheme is treated as a relative URL by browsers,
// so clicking it navigates to a 404 page instead of starting a call.
const html = fs.readFileSync(
  path.join(process.cwd(), "templates", "index.html"),
  "utf8",
);

const anchors = [...html.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)];
const hotlineAnchors = anchors.filter((match) =>
  /hotline/i.test(match[2].replace(/<[^>]+>/g, " ")),
);

assert.ok(
  hotlineAnchors.length > 0,
  "expected to find at least one Hotline link in templates/index.html",
);

for (const [, href, inner] of hotlineAnchors) {
  const label = inner.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  assert.ok(
    href.startsWith("tel:"),
    `Hotline link "${label}" points at "${href}" instead of a tel: URL`,
  );
}

console.log(`all ${hotlineAnchors.length} Hotline links use tel: URLs`);
