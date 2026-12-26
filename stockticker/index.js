import getFakeStockData from './fakeStockAPI.js'

const xardEl = document.querySelector('#sc0')
let stockdata = getFakeStockData()
let lastPrice = stockdata.price

const orb = [
    "🟢", 
    "🔴", 
    "🟡"
];

function updateStock(domEl, stock, lp) {
    let idx = stock.price > lp ? 0 : (stock.price < lp ? 1 : 0)

    domEl.innerHTML = `
        <p>Name: ${stock.name}</p>
        <p>Symbol: ${stock.symbol}</p>
        <p>Price: $${stock.price}${orb[idx]}</p>
        <p>Time: ${stock.time}</p>        
    `
    lp = stock.price
    stock = getFakeStockData()
    setTimeout(updateStock, 1000, domEl, stock, lp)
}

updateStock(xardEl, stockdata, lastPrice)