const http = require("http");
require("dotenv").config();


const API_KEY = process.env.COINGECKO_API_KEY

async function fetchCoinsData() {
    const url = "https://api.coingecko.com/api/v3/global"
    const response = await fetch(url, { headers: { 'x-cg-demo-api-key': API_KEY } });

    const data = await response.json();
    return data

}
const server = http.createServer(async (request, response) => {
    try {
        const data = await fetchCoinsData()
        response.setHeader("Access-Control-Allow-Origin", "*")
        response.setHeader("Content-Type", "application/json")
        response.end(JSON.stringify(data))
    } catch (error) {
        console.log("error in accessing data:", error.message);
    }
}

)

server.listen(3000, () => {
    console.log("Server is listening on port 3000");
})
