// document.addEventListener("DOMContentLoaded" , fetchGlobal )

function getLocalStorageData(key){
    const savedData = localStorage.getItem(key);
    if(!savedData){
        return null;
    }
    return savedData;
}

async function fetchCoinsData(){
    const url = "https://api.coingecko.com/api/v3/global"
    const response = await fetch(url ,{ headers :{'x-cg-demo-api-key': 'CG-oNRsMjLZ8F1CmStjFoXqv3Vx'} } );
 
    const data = await response.json();
    console.log(data)
    
}
function fetchGlobal(){
    const key = "Global__Data"
    fetchCoinsData()
    // const localData = getLocalStorageData(key);
    // if(!localData){
    //     fetchCoinsData()
    // }else{
    //     displayGlobalData(localData);
    // }
    console.log("hello world")
}
fetchGlobal()