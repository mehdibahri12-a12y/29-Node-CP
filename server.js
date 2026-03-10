import http from 'http';

const server = http.createServer((req, res) => {
  res.end('<h1>Hello, World!</h1>');
});

server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});