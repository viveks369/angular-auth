const express = require('express');
const db = require('./db');

const app = express();

app.get('/', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM users');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
});

app.post('/register', async(req, res) =>{
    // try{
    //     const register = await db.query('insert INTO Users (firstname,lastname,email,password) values ("abc","bcd","abc@gmail.com","123456"); ')
    // }
    res.send(req.body);
    console.log(req.body);
})

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});