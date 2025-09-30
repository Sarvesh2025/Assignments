const express = require('express');
const router = express.Router();
 
router.use(express.json());
 
router.get('/stud/:username', (req, res) => {
        const { username } = req.params;
        res.render('welcomeUser', { name: username });
 });
 
router.post('/prof/:username', (req, res) => {
    const { username } = req.params;
    res.render('welcomeUser', { name: username });
});

router.post('/emp', (req, res) => {
    res.render('welcomeUser', { name: 'Employee' });
});
 
module.exports = router;
 