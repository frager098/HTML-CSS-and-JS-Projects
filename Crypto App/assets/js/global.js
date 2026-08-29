document.addEventListener("DOMContentLoaded", fetchGlobal)

function getLocalStorageData(key) {
    const savedData = localStorage.getItem(key);
    if (!savedData) {
        return null;
    }
    return savedData;
}


async function getData() {
    const response = await fetch("http://localhost:3000");

    const data = await response.json();

    console.log(data);
}

function fetchGlobal() {
    const key = "Global__Data"
    const localData = getLocalStorageData(key);
    if (!localData) {
        getData()
    } else {
        displayGlobalData(localData);
    }
    console.log("hello world")
}
