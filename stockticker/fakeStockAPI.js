export default function getFakeStockData() {
    return {
        name: "QTechAI",
        symbol: "QTA",
        price: getPrice(0.001, 2),
        time: new Date().toLocaleString()
    }
}

function getPrice(mn, mx) {
    return ((Math.random()*(mx-mn))+mn).toFixed(3)
}