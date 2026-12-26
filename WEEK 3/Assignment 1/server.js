const http = require("http");
const fs = require("fs");
const path = require("path");

const port = process.env.PORT || 3000;
const apiKey = process.env.OPENWEATHER_API_KEY;

if (!apiKey) {
    console.error("Missing OPENWEATHER_API_KEY. Add it to the .env file.");
    process.exit(1);
}

const staticFiles = {
    "/": "index.html",
    "/index.html": "index.html",
    "/script.js": "script.js"
};

const server = http.createServer(async (request, response) => {
    const requestUrl = new URL(request.url, `http://${request.headers.host}`);

    if (requestUrl.pathname === "/api/weather") {
        const city = requestUrl.searchParams.get("city")?.trim();

        if (!city) {
            response.writeHead(400, { "Content-Type": "application/json" });
            response.end(JSON.stringify({ error: "City is required." }));
            return;
        }

        try {
            const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
            const weatherResponse = await fetch(weatherUrl);
            const weatherData = await weatherResponse.json();

            response.writeHead(weatherResponse.ok ? 200 : weatherResponse.status, {
                "Content-Type": "application/json"
            });
            response.end(JSON.stringify(weatherData));
        } catch (error) {
            response.writeHead(500, { "Content-Type": "application/json" });
            response.end(JSON.stringify({ error: "Weather service is unavailable." }));
        }

        return;
    }

    const fileName = staticFiles[requestUrl.pathname];

    if (!fileName) {
        response.writeHead(404);
        response.end("Not found");
        return;
    }

    fs.readFile(path.join(__dirname, fileName), (error, content) => {
        if (error) {
            response.writeHead(500);
            response.end("Server error");
            return;
        }

        const contentType = fileName.endsWith(".html")
            ? "text/html; charset=utf-8"
            : "text/javascript; charset=utf-8";

        response.writeHead(200, { "Content-Type": contentType });
        response.end(content);
    });
});

server.listen(port, () => {
    console.log(`Weather app running at http://localhost:${port}`);
});
