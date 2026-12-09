const GLOBAL_DATA_KEY = "Global__Data";

document.addEventListener("DOMContentLoaded", fetchGlobal);

function getLocalStorageData(key) {
    const savedData = localStorage.getItem(key);

    if (!savedData) {
        return null;
    }

    try {
        return JSON.parse(savedData);
    } catch (error) {
        console.error("Unable to read saved global data:", error);
        localStorage.removeItem(key);
        return null;
    }
}

function extractGlobalData(data) {
    const {
        active_cryptocurrencies: coins,
        markets: exchanges,
        total_market_cap: { usd: marketCap },
        total_volume: { usd: volume24h },
        market_cap_percentage: { btc: btcDominance, eth: ethDominance },
        market_cap_change_percentage_24h_usd: marketCapChange24h
    } = data.data;

    return {
        coins,
        exchanges,
        marketCap,
        volume24h,
        btcDominance,
        ethDominance,
        marketCapChange24h
    };
}

function formatCompactUsd(value) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        notation: "compact",
        maximumFractionDigits: 3
    }).format(value);
}

function prepareGlobalDataForDisplay(globalData) {
    const isMarketCapUp = globalData.marketCapChange24h >= 0;

    return {
        coins: globalData.coins.toLocaleString("en-US"),
        exchanges: globalData.exchanges.toLocaleString("en-US"),
        marketCap: formatCompactUsd(globalData.marketCap),
        volume24h: formatCompactUsd(globalData.volume24h),
        dominance: `BTC ${globalData.btcDominance.toFixed(1)}% - ETH ${globalData.ethDominance.toFixed(1)}%`,
        marketCapChange: `${globalData.marketCapChange24h.toFixed(1)}%`,
        marketCapChangeClass: isMarketCapUp ? "green" : "red",
        marketCapChangeIcon: isMarketCapUp
            ? "ri-arrow-drop-up-line"
            : "ri-arrow-drop-down-line"
    };
}

async function getData() {
    const response = await fetch("http://localhost:3000");
    console.log("hello")

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    const globalData = extractGlobalData(data);

    localStorage.setItem(GLOBAL_DATA_KEY, JSON.stringify(globalData));
    return globalData;
}

async function fetchGlobal() {
    try {
        const localData = getLocalStorageData(GLOBAL_DATA_KEY);
        const globalData = localData ?? await getData();
        console.log(localData, "local")
        const displayData = prepareGlobalDataForDisplay(globalData);

        displayGlobalData(displayData);
    } catch (error) {
        console.error("Unable to display global crypto data:", error);
    }
}

function displayGlobalData(data) {
    document.getElementById("coins-count").textContent = data.coins;
    document.getElementById("exchanges-count").textContent = data.exchanges;
    document.getElementById("marketCap").textContent = data.marketCap;
    document.getElementById("volume").textContent = data.volume24h;
    document.getElementById("dominance").textContent = data.dominance;

    const marketCapChange = document.getElementById("marketCapChange");
    marketCapChange.className = data.marketCapChangeClass;
    marketCapChange.textContent = data.marketCapChange;

    const changeIcon = document.createElement("i");
    changeIcon.className = data.marketCapChangeIcon;
    marketCapChange.append(changeIcon);
}
