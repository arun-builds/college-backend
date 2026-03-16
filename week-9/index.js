const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    if(req.url === '/') {
        res.end('Hello World');
    } else if(req.url === '/about') {
        res.end('About Page');
    }
    else if(req.url === '/write-log') {
        const log = `I visited the website at ${new Date().toISOString()} \n`;
        fs.appendFile('log.txt', log, 'utf-8', (err) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/html' });
                res.end('<h1>500 Internal Server Error</h1>');
            }
            res.end('Log written');
        });
    }
    else if(req.url === '/read-log') {
        fs.readFile('log.txt', 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/html' });
                res.end('<h1>500 Internal Server Error</h1>');
            }
            res.end(data);
        });
    }
    else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1>');
    }
});




server.listen(3000, () => {
    console.log('Server is running on port 3000');
});