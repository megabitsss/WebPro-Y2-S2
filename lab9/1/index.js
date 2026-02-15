const express = require("express");
const path = require("path");
const port = 3000;
const sqlite3 = require("sqlite3").verbose();

//Creating Express server
const app = express();

let db = new sqlite3.Database("userdata.db", (err) => {
    if (err) {
        return console.log(err);
    }
    console.log('Successfully connected to database..');
});

//Static Resources
app.use(express.static('public'));
//Set EJS as templating engine
app.set('view engine', 'ejs');

//Routing path
app.get('/', (req, res) => {
    const sql = "SELECT * FROM users";
    db.all(sql, (err, result) => {
        if (err) {
            console.log(err);
        } else {
            console.log(result);
            res.render('home', { data: result});
        }
    });
});

app.get('/detail/:id', (req, res) => {
    let sql = `SELECT id, first_name, last_name, username, email FROM users
                WHERE id=?`; //
    //db.all ได้เป็น array of objects = [{ }, { }, { }]
    //db.get ได้เป็น object ตัวเดียว = {key: value, key:value }
    db.get(sql, [req.params.id], (err, rows) => { //คืนค่าเป็น array ถ้ามีตัวเดียวก็เป็น data[0].id, array ตัวสองคือค่าที่ไปเชื่อมกับ binding
        if (err) {
            return console.error(err); //stop function instantly
        }
        console.log("Showing user information!");
        res.render('profile', {data:rows})
    });
});

app.get('/profile', (req, res) => {

});

app.listen(port, () => {
    console.log("Server started..");
});