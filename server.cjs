const path = require('node:path');
const jsonServer = require('json-server');

const server = jsonServer.create();
server.use(jsonServer.defaults());
server.use(jsonServer.router(path.join(__dirname, 'db.json')));

const port = Number(process.env.PORT || 3100);
const host = process.env.PORT ? '0.0.0.0' : '127.0.0.1';
server.listen(port, host, () => console.log('TechShare API ready on port', port));
