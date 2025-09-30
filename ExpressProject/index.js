let express= require('express');
let cartifyRouter=require('./cartify');
let app=express();
let port=3000;

app.get('/home',(req,res)=>{
    res.send('Hello World from Express');
});
app.get('/cartify', (req, res) => {
    res.send('This is the cartify page - GET');
});

app.use('/cartify', cartifyRouter);



app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
