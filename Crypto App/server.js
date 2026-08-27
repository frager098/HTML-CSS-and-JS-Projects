require("dotenv").config();
const API_KEY = process.env.COINGECKO_API_KEY
async function fetchCoinsData(){
    const url = "https://api.coingecko.com/api/v3/global"
    const response = await fetch(url ,{ headers :{'x-cg-demo-api-key': API_KEY } } );
 
    const data = await response.json();
    console.log(data)
    
}
fetchCoinsData()