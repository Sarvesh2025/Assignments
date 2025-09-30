const express = require('express');
const app = express();
const port = 3000;
const router = express.Router();
const convergentroutes = require('./routes');

router.use('/yatri/profile', convergentroutes);

// router.get('/yatri/profile', (req, res) => {
//   res.send('This is the profile page - GET');
// });

module.exports = router;
