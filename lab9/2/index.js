//lab9-2 index.js
const express = require("express");
const path = require("path");
const port = 3000;
const sqlite3 = require("sqlite3").verbose();

//Creating Express server
const app = express();

let db = new sqlite3.Database("questions.db", (err) => {
    if (err) {
        return console.log(err);
    }
    console.log('Successfully connected to database..');
});

//Static Resources
app.use(express.static('public'));
//Set EJS as template enjine
app.set('view engine', 'ejs');

//Routing
app.get('/', (req, res) => {
    const sql = 'SELECT * FROM questions';

    db.all(sql, (err, rows) => {
        if (err) {
            return console.error(err);
        }
    res.render('home', { data:rows });
    });
});

app.listen(port, () => {
    console.log("Server started!!!");
});