const fs = require('fs');

var file = 'products.json'
/*
function createFile() {
 fs.open(file,'w',(err) =>
 {
     console.log(err);
 });
}

function loadDataAsynch() /// copy the data from one file to another file
{
    fs.readFile(file, (err,data) => {
        console.log('reading async.....');
        console.log(data.toString());
        // adding the below code after running the main.js
        fs.writeFile('copy.json',data.toString(),(err)=>{
            if(err)
            console.log(err); 
            else
            console.log('written the data....');
        })
    });
    // till here
    console.log('finished reading asynch !!!!!');
}
loadDataAsynch()

*/
//--------------- writing data into file --------------//
function loadData()
{
    console.log('we are starting with loadData() method....');
    var products = fs.readFileSync(file, {encoding: 'utf8'}); // array of data comingfrom json file
    return JSON.parse(products.toString())
}

function writeData(product_id, product_name, product_price){
    console.log('we are starting with writeData() method....');
    var products = loadData();  // array in which we are pulling the recrods from products.json
    products.products.push({
        "id": product_id,
        "name": product_name,
        "price": product_price
    });
    fs.writeFileSync(file,JSON.stringify(products,null,2));
}

module.exports={
    load: loadData,
    writeProduct: writeData
}
   

