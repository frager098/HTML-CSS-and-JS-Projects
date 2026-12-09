const http = require("http");
require("dotenv").config();


const API_KEY = process.env.COINGECKO_API_KEY
const PORT = Number(process.env.PORT) || 3000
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
        console.log(JSON.stringify(data) , "server")
        response.end(JSON.stringify(data))
    } catch (error) {
        console.error("error in accessing data:", error.message);
        response.statusCode = 500;
        response.setHeader("Content-Type", "application/json");
        response.end(JSON.stringify({
        error: "Unable to retrieve coin data"
    }));
        //     console.error("CoinGecko request failed:", error);
    //     console.error("Underlying cause:", error.cause);
    //     response.statusCode = 500;
    //     response.setHeader("Access-Control-Allow-Origin", "*");
    //     response.setHeader("Content-Type", "application/json");
    //     response.end(JSON.stringify({
    //     error: "Could not fetch CoinGecko data"
    // }));
    }
}

)

server.listen(PORT, () => {
    console.log("Server is listening on port 3000");
})
