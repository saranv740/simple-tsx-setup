import http from "node:http"

const server = http.createServer();

// Listen to the request event
server.on('request', (_, res) => {
	res.writeHead(200, { 'Content-Type': 'application/json' });
	res.end(JSON.stringify({
		data: 'Hello World!',
	}));
});

server.listen(8000, () => {
	console.log("started on port", 8000)
});
