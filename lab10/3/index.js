const express = require('express');
const path = require('path');
const port = 3000;
const sqlite3 = require('sqlite3').verbose();

//Creating Express
const app = express();

//Connect to SQLite database
let db = new sqlite3.Database('test.db', (err) => {
    if (err) {
        return console.error(err.message);
    }
    console.log("Successfully connected to database..");
});

//Static Res.
app.use(express.static('public'));
//Set EJS as template engine
app.set('view engine', 'ejs');
//ทำให้อ่าน JSON ได้, อ่านข้อมูลจาก HTML Form
app.use(express.json());
app.use(express.urlencoded({ extended: true}));

app.get('/', (req, res) => {
    const endpoint = "http://webdev.it.kmitl.ac.th:4000/books";
    fetch(endpoint)
        .then(response => response.json())
        .then(books => {
            console.log(books);
            res.render('home.ejs', { data:books });
        })
        .catch(error => {
            console.log(error);
        })
});

app.listen(port, () => {
    console.log(`Starting server at port ${port}`);
});