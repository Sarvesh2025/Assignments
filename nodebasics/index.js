const fs = require('fs');
const readline = require('readline');
const addProd = require('./writeFileSync');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


function createBackup() {
    try {
        const data = fs.readFileSync('products.json', 'utf8');
        const currentProducts = JSON.parse(data);
        
        const backupFileName = `products_backup.js`;
        
        fs.writeFileSync(backupFileName, JSON.stringify(currentProducts, null, 2));
        console.log(`Backup created as ${backupFileName}`);
        return backupFileName;
    } catch (err) {
        console.error('Error creating backup:', err);
        return null;
    }
}


function addProduct(callback) {
    const product = {};
   
    
    rl.question('Enter product ID: ', (id) => {
        product.id = parseInt(id);
        rl.question('Enter product name: ', (name) => {
            product.name = name;
            rl.question('Enter product price: ', (price) => {
                product.price = parseFloat(price);

                addProd.writeProduct(product.id, product.name, product.price);
                callback(null);

                
                        
                        // // Read existing products
                        // fs.readFile('products.json', 'utf8', (err, data) => {
                        //     if (err) {
                        //         console.error('Error reading file:', err);
                        //         callback(err);
                        //         return;
                        //     }
                            
                        //     const products = JSON.parse(data);
                        //     products.products.push(product);
                            
                        //     // Write updated products back to file
                        //     fs.writeFile('products.json', JSON.stringify(products, null, 2), (err) => {
                        //         if (err) {
                        //             console.error('Error writing file:', err);
                        //             callback(err);
                        //             return;
                        //         }
                        //         console.log('Product added successfully!');
                        //         callback(null);
                        //     });

                       // });
                    });
                });
            });

        }

function user1() {
    try {
        const data = fs.readFileSync('products.json', 'utf8');
        console.log('Synchronous read:\n', JSON.parse(data));
    } catch (err) {
        console.error('Error reading file:', err);
    }
}

function user2() {
    fs.readFile('products.json', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading file:', err);
            return;
        }
        console.log('Asynchronous read (callback):\n', JSON.parse(data));
    });
}


 function user3() {
     fs.readFile('products.json', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading file:', err);
            return;
        }
        console.log('Asynchronous read (callback):\n', JSON.parse(data));
    });
}

async function main() {
    console.log('Starting product management system...');
    
    addProduct(async (err) => {
        if (err) {
            console.error('Error in adding product');
            rl.close();
            return;
        }

        const backupFile = createBackup();
        if (!backupFile) {
            console.error('Failed to create backup');
            rl.close();
            return;
        }
        console.log('\nReading using three different methods:');
        console.log('\n1. Synchronous read (user1):');
        user1();

        console.log('\n2. Asynchronous read  (user2):');
        user2();

        console.log('\n3. Asynchronous read  (user3):');
         user3();

        // 4. Delete the backup file
        setTimeout(() => {
            fs.unlink(backupFile, (err) => {
                if (err) {
                    console.error('Error deleting backup file:', err);
                } else {
                    console.log(`Backup file ${backupFile} deleted successfully`);
                }
                rl.close();
            });
        }, 2000);
    });
}

main()