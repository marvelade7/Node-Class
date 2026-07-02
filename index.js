const express = require('express')
const app = express();
const name = 'Emmanuel Adiodun'
const dotenv = require('dotenv')
dotenv.config()
const mongoose = require('mongoose')

const port = process.env.port
const URI = process.env.MONGODB_URI

mongoose.connect(URI) 
.then(() => {
    console.log('Connected to mongoose');
})
.catch((err) => {
    console.log('Error connecting to MongoDB', err);
})

app.set('view engine', 'ejs')
// const students = [
//     {
//         Name: 'John Doe',
//         Age: 20,
//         Grade: 'A'
//     },
//     {
//         Name: 'Jane Smith',
//         Age: 22,
//         Grade: 'B'
//     },
//     {
//         Name: 'Alex smith',
//         Age: 20,
//         Grade: 'C'
//     },
//     {
//         Name: 'Jane smile',
//         Age: 24,
//         Grade: 'B'
//     },
//     {
//         Name: 'John Doe',
//         Age: 20,
//         Grade: 'A'
//     },
//     {
//         Name: 'Jane Smith',
//         Age: 22,
//         Grade: 'B'
//     },
// ]

app.get('/home', (req, res) => {
    res.send('Welcome home')
    console.log('welcome');
})

app.get('/student', (req, res) => {
    res.send(students)
    // console.log(__dirname);
})

app.get('/', (req, res) => {
    res.sendFile(__dirname + "/index.html")
})

// app.get('/about', (req, res) => {
//     res.render('index', {name:name})
// })

app.get('/about', (req, res) => {
    res.render('about', {name:name})
})

// let portNum = 2000
app.listen(port, () => {
    console.log(`I am runnung on port ${port}`);
})
