let express = require('express');
let router = express.Router();

router.get('/', (req, res) => {
    res.send('Welcome to Cartify!');
});


router.get('/login', (req, res) => {
    res.send('This is the login page');
}
);

router.get('/home', (req, res) => {
    res.send('This is the home page');
}
);

module.exports = router;
