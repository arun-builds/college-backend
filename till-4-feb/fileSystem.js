import fs from 'fs';

fs.writeFile('data.txt','Hello, World!', (err) => {
    if (err) {
        console.log(err);
    } else {
        console.log('File created');
    }
})

fs.appendFile('data.txt',' added from fileSystem.js', (err) => {
    if (err) {
        console.log(err);
    } else {
        console.log('File appended');
    }
})

fs.copyFile('data.txt','data2.txt', (err) => {
    if (err) {
        console.log(err);
    } else {
        console.log('File copied');
    }
})

fs.rename('data2.txt','renamed.txt', (err) => {
    if (err) {
        console.log(err);
    } else {
        console.log('File renamed');
    }
})

fs.unlink('renamed.txt', (err) => {
    if (err) {
        console.log(err);
    } else {
        console.log('File deleted');
    }
})
