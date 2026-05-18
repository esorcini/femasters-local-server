const http = require("http");

http.createServer(function (req, res) {
	res.write("First backend code I'm writing!");
	res.end();
}).listen(3000);

console.log("Server started on port 3000");
