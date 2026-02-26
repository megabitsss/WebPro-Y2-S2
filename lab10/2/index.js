const express = require('express');
const path = require('path');
const port = 3000;
const sqlite3 = require('sqlite3').verbose();

//Creating Express
const app = express();

//Connect to SQLite database
let db = new sqlite3.Database('todo.db', (err) => {
    if (err) {
        return console.error(err.message);
    }
    const create = `CREATE TABLE IF NOT EXISTS todo (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    title VARCHAR(30),
                    deadline DATE,
                    description VARCHAR(30),
                    status INTEGER DEFAULT 0);`
    db.run(create, (err) => {
        if (err) {
            console.error('Error creating table', err);
        }
    });
    console.log("Successfully connected to database..");
});

//Static Res.
app.use(express.static('public'));
//Set EJS as template engine
app.set('view engine', 'ejs');
//ทำให้อ่าน JSON ได้, อ่านข้อมูลจาก HTML Form
app.use(express.json());
app.use(express.urlencoded({ extended: true}));

//Using web services
app.get('/', (req, res) => {
    const endpoint = "http://localhost:3000/data";
    fetch(endpoint)
        .then(response => response.json()) //function(response) {return response.json();}
        .then(data => {
            console.log('Fetched data is ', data);
            res.render('home.ejs', { data: data} );
        })
        .catch(err => {
            console.error(err);
        })
    });

app.get('/createItem', (req,res) => { //Show form webpage
    res.render('add.ejs');
});

app.post('/createItem', (req,res) => { //Send data from form webpage
    const sql = `INSERT INTO todo(title, description, deadline)
                VALUES (?, ?, ?);`;
    const { title, desc, deadline } = req.body;
    db.run(sql, [ title, desc, deadline ], (err) => {
        if (err) {
            console.error(err);
        }
        res.redirect('/');
    });
});

//Creating web services
app.get('/data', (req, res) => {
    const sql = `SELECT * FROM todo`
    db.all(sql, (err, rows) => {
        if (err) {
            console.error('Error SELECT data', err);
        }
        console.log('Here is selected data', rows);
        res.send(JSON.stringify(rows)); //เอาไฟล์ JSON ที่ได้จาก byte -> string
    });
});

app.put('/updateCheckbox/:id', (req, res) => {
    const id = req.params.id;
    const { status } = req.body;

    const sql = `
        UPDATE todo
        SET status = ?
        WHERE id = ?
    `;

    db.run(sql, [status, id], (err) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Error updating");
        }
        res.send("Updated");
    });
});

app.listen(port, () => {
    console.log(`Starting server at port ${port}`);
});