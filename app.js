import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.get('/', function(req, res) {
    res.send("Hola mundo!!")
});

const port = process.env.PORT;
app.listen(port);

