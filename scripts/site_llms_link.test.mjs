import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const index = readFileSync(new URL("../site/index.html", import.meta.url), "utf8");

test("footer links to llms.txt", () => {
  const footer = index.slice(index.indexOf("<footer"), index.indexOf("</footer>"));
  assert.match(footer, /<a href="llms\.txt"\s+data-i18n="footer\.llms">/);
});
