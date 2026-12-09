const GLOBAL_DATA_KEY = "Global__Data";

document.addEventListener("DOMContentLoaded", fetchGlobal);

const GLOBAL_FIELDS = [
    "coins",
    "exchanges",
    "marketCap",
    "volume24h",
    "btcDominance",
    "ethDominance",
    "marketCapChange24h"
];

function isValidGlobalData(data) {
    if (!data || typeof data !== "object") {
        return false;
    }

    return GLOBAL_FIELDS.every(field =>
        Object.hasOwn(data, field) &&
        (data[field] === null || typeof data[field] === "number")
    ) && GLOBAL_FIELDS.some(field => data[field] !== null);
}

function getLocalStorageData() {
    const savedData = localStorage.getItem(GLOBAL_DATA_KEY);
    if (!savedData) return null;

    try {
        const data = JSON.parse(savedData);

        if (isValidGlobalData(data)) return data;
    } catch (error) {
        console.warn("Invalid saved global data:", error);
    }

    localStorage.removeItem(GLOBAL_DATA_KEY);
    return null;
}

function extractGlobalData(response) {
    const data = response?.data;

    if (!data || typeof data !== "object") {
        throw new Error("API response does not contain global data");
    }

    function numberOrNull(value) {
        return typeof value === "number" && Number.isFinite(value)
            ? value
            : null;
    }

    const globalData = {
        coins: numberOrNull(data.active_cryptocurrencies),
        exchanges: numberOrNull(data.markets),
        marketCap: numberOrNull(data.total_market_cap?.usd),
        volume24h: numberOrNull(data.total_volume?.usd),
        btcDominance: numberOrNull(data.market_cap_percentage?.btc),
        ethDominance: numberOrNull(data.market_cap_percentage?.eth),
        marketCapChange24h: numberOrNull(
            data.market_cap_change_percentage_24h_usd
        )
    };

    if (!isValidGlobalData(globalData)) {
        throw new Error("API response contains no usable global data");
    }

    return globalData;
}

function formatCompactUsd(value) {
    if (value === null) return "N/A";

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        notation: "compact",
        maximumFractionDigits: 3
    }).format(value);
}

function prepareGlobalDataForDisplay(data) {
    const formatCount = value =>
        value === null ? "N/A" : value.toLocaleString("en-US");

    const formatDominance = (label, value) =>
        `${label} ${value === null ? "N/A" : `${value.toFixed(1)}%`}`;

    const change = data.marketCapChange24h;

    return {
        coins: formatCount(data.coins),
        exchanges: formatCount(data.exchanges),
        marketCap: formatCompactUsd(data.marketCap),
        volume24h: formatCompactUsd(data.volume24h),
        dominance: [
            formatDominance("BTC", data.btcDominance),
            formatDominance("ETH", data.ethDominance)
        ].join(" - "),
        marketCapChange: change === null ? "N/A" : `${change.toFixed(1)}%`,
        marketCapChangeClass: change === null
            ? ""
            : change >= 0 ? "green" : "red",
        marketCapChangeIcon: change === null
            ? ""
            : change >= 0
                ? "ri-arrow-drop-up-line"
                : "ri-arrow-drop-down-line"
    };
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

    if (data.marketCapChangeIcon) {
        const icon = document.createElement("i");
        icon.className = data.marketCapChangeIcon;
        marketCapChange.append(icon);
    }
}

function displayUnavailableData() {
    displayGlobalData({
        coins: "N/A",
        exchanges: "N/A",
        marketCap: "N/A",
        volume24h: "N/A",
        dominance: "BTC N/A - ETH N/A",
        marketCapChange: "N/A",
        marketCapChangeClass: "",
        marketCapChangeIcon: ""
    });
}

async function getData() {
    const response = await fetch("http://localhost:3000");

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    return extractGlobalData(await response.json());
}

async function fetchGlobal() {
    try {
        const cachedData = getLocalStorageData();
        const globalData = cachedData ?? await getData();

        displayGlobalData(prepareGlobalDataForDisplay(globalData));

        if (!cachedData) {
            localStorage.setItem(GLOBAL_DATA_KEY, JSON.stringify(globalData));
        }
    } catch (error) {
        console.error("Unable to display global crypto data:", error);
        displayUnavailableData();
    }
}
