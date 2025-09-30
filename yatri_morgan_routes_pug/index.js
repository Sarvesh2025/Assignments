const express = require('express');
const app = express();
const port = 3000;
const yatriRouter = require('./yatri');
const { join } = require("path");

const morgan = require("morgan");
const {createWriteStream} = require("fs");
 
const logFile = join(__dirname, "blogchefNew.log");   // create the log file in the current project directory
 
/*--------------Morgan module ------------------*/
app.use(morgan(":method - :url - :date - :response-time ms"));  // morgan template
app.use(
  morgan(":method -:url - :date - :response-time ms", {
    stream: createWriteStream(logFile, { flags: "a" }),
  })
);

// console.log(yatriRouter);
app.set('views', './views');
app.set('view engine', 'pug');

app.get('/', (req, res) => {
  res.render('yatri');
});

app.get('/register', (req, res) => {
 res.render('register');
});
app.get('/login', (req, res) => {
  res.render('login');
 }
);
app.use('/student', yatriRouter);
app.use('/professor', yatriRouter);
app.use('/employee', yatriRouter);

app.listen(port, () => {
  console.log(`Yatri app listening at http://localhost:${port}`);
}); 