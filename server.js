const http = require("node:http");
const { stringify } = require("node:querystring");

const funnyJoke = {
  setup: "I'm reading a book on anti-gravity",
  punchline: "It's impossible to put down 😝",
};

const server = http.createServer((req, res) => {
  const { method, url } = req;
  const { pathname, searchParams } = new URL(req.url, "http://localhost:8080");
  console.log(`${method} ${url} ${new Date().toISOString()}`);

  console.log(`Received: ${method} request for ${url}`);

  // Route 1: GET /
  if (method === "GET" && pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to my webpage :P");
    return;
  }

  // Route 2: GET /api/joke
  if (method === "GET" && pathname === "/api/joke") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(funnyJoke));
    return;
  }

  // Route 3: GET /api/rollDie
  if (method === "GET" && pathname === "/api/rollDie") {
    let quantity = parseInt(searchParams.get("quantity"));

    if (isNaN(quantity) || quantity <= 0) {
      quantity = 1;
    }

    const rolls = Array.from(
      { length: quantity },
      () => Math.floor(Math.random() * 6) + 1,
    );

    res.writeHead(200, { "Content-type": "application/json" });
    res.end(JSON.stringify({ rolls }));
    return;
  }
  res.writeHead(404, { "Content-type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
  return;
});

server.listen(8080, () => {
  console.log("Server listening on http://localhost:8080");
});
