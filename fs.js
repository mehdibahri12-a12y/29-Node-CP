import fs from 'fs';

fs.open('example.txt', 'w+', (err, fd) => {
    if (err) return console.error(err);
    fs.writeFile('example.txt', 'Hello, World!', (err) => {
        if (err) return console.error(err);
        console.log('File created and written successfully');
    })
});

fs.readFile('hello.txt', (err, data) => {
    if (err) return console.error(err);
    console.log('Content of hello.txt:', data.toString());
});