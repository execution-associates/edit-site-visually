import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
export const server = createServer(async (req, res) => {
  if (req.url === "/") req.url = "/demo/index.html";
  if (
    !/^\/(demo\/index.html|edit-site-visually\/assets\/(editor.css|editor.mjs|model.mjs))$/.test(
      req.url,
    )
  ) {
    res.writeHead(404).end();
    return;
  }
  res.setHeader(
    "Content-Type",
    req.url.endsWith(".html")
      ? "text/html"
      : req.url.endsWith(".css")
        ? "text/css"
        : "text/javascript",
  );
  res.end(await readFile(new URL(".." + req.url, import.meta.url)));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
console.log(
  "Open http://127.0.0.1:" + server.address().port + "/ for the local demo.",
);
