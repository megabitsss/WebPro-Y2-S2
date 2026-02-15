//lab9-2 index.js
const express = require("express");
const path = require("path");
const port = 3000;
const sqlite3 = require("sqlite3").verbose();

//Creating Express server
const app = express();

let db = new sqlite3.Database("customers.db", (err) => {
    if (err) {
        return console.log(err);
    }
    const create = `CREATE TABLE IF NOT EXISTS customers (
                    CusID INTEGER PRIMARY KEY AUTOINCREMENT,
                    CusName VARCHAR(30) NOT NULL,
                    ProductName VARCHAR(40) NOT NULL,
                    Address VARCHAR(50) NOT NULL,
                    Phone VARCHAR(10) NOT NULL,
                    Status VARCHAR(10) NOT NULL)`
    console.log('Successfully connected to database..');
    db.run(create, (err) => {
        if (err) {
            return console.error('Error creating table')
        }
    });
});

//Static Resources
app.use(express.static('public'));
//Set EJS as template enjine
app.set('view engine', 'ejs');

//Routing
app.get('/', (req, res) => {
    const sql = 'SELECT * FROM customers';
    db.all(sql, (err, rows) => {
        if (err) {
            return console.error(err);
        }
        res.render('home', { data:rows });
    });
});

app.get('/buy', (req, res) => {
    const sql = `INSERT INTO customers(CusName, ProductName, Address, Phone, Status)
                VALUES(?, ?, ?, ?, ?)`;
    const { cus_name, prod_name, address, phone } = req.query;
    db.run(sql, [cus_name, prod_name, address, phone, "รอดำเนินการ"], (err, rows) => {
        if (err) {
            return console.error(err);
        }
        res.redirect('/');
        console.log("Insert product successfully..");
    });
});

app.get('/changeStatus', (req, res) => {
    const { id, status } = req.query;
    const sql = `UPDATE customers
                SET Status = ?
                WHERE CusID = ?`
    db.run(sql, [status, id], (err) => {
        if (err) {
            return console.error(err);
        }
        res.redirect('/');
        console.log("Update status successfully..")
    });
});

app.listen(port, () => {
    console.log("Server started!!!");
});