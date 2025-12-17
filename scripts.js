const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")
const currencySelectFrom = document.querySelector(".currency-select-from")
const inputCurrency = document.querySelector(".input-currency")

const currencies = {
    real: {
        name: "Real Brasileiro",
        symbol: "BRL",
        locale: "pt-BR",
        image: "./assets/real.png"
    },
    dolar: {
        name: "Dólar Americano",
        symbol: "USD",
        locale: "en-US",
        image: "./assets/dolar.png"
    },
    euro: {
        name: "Euro",
        symbol: "EUR",
        locale: "de-DE",
        image: "./assets/euro.png"
    },
    libra: {
        name: "Libra Esterlina",
        symbol: "GBP",
        locale: "en-GB",
        image: "./assets/libra.png"
    },
    bitcoin: {
        name: "Bitcoin",
        symbol: "BTC",
        image: "./assets/bitcoin.png"
    }
}

// 🔹 BUSCA COTAÇÃO ATUAL
async function getRates() {
    // moedas normais
    const fiatResponse = await fetch("https://api.exchangerate-api.com/v4/latest/USD")
    const fiatData = await fiatResponse.json()

    // bitcoin
    const btcResponse = await fetch(
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd"
    )
    const btcData = await btcResponse.json()

    return {
        real: fiatData.rates.BRL,
        dolar: 1,
        euro: fiatData.rates.EUR,
        libra: fiatData.rates.GBP,
        bitcoin: btcData.bitcoin.usd // valor do BTC em dólar
    }
}


// 🔹 CONVERTE VALORES
async function convertValues() {
    const inputValue = Number(inputCurrency.value.replace(",", "."))
    if (!inputValue || inputValue <= 0) return

    const fromKey = currencySelectFrom.value
    const toKey = currencySelect.value

    const fromCurrency = currencies[fromKey]
    const toCurrency = currencies[toKey]

    const rates = await getRates()

    // transforma tudo em dólar primeiro
    const valueInDollar =
        fromKey === "bitcoin"
            ? inputValue * rates.bitcoin
            : inputValue / rates[fromKey]

    // converte para moeda final
    const result =
        toKey === "bitcoin"
            ? valueInDollar / rates.bitcoin
            : valueInDollar * rates[toKey]

    // valor de origem
    document.querySelector(".currency-value-to-convert").innerHTML =
        fromKey === "bitcoin"
            ? inputValue + " BTC"
            : new Intl.NumberFormat(fromCurrency.locale, {
                  style: "currency",
                  currency: fromCurrency.symbol
              }).format(inputValue)

    // valor convertido
    document.querySelector(".currency-value").innerHTML =
        toKey === "bitcoin"
            ? result.toFixed(6) + " BTC"
            : new Intl.NumberFormat(toCurrency.locale, {
                  style: "currency",
                  currency: toCurrency.symbol
              }).format(result)
}


// 🔹 MUDA IMAGENS E NOMES
function changeCurrency() {
    const from = currencies[currencySelectFrom.value]
    const to = currencies[currencySelect.value]

    document.querySelector(".from-img").src = from.image
    document.querySelector(".from-name").innerText = from.name

    document.querySelector(".currency-img").src = to.image
    document.getElementById("currency-name").innerText = to.name

    convertValues()
}

// 🔹 EVENTOS
convertButton.addEventListener("click", convertValues)
currencySelectFrom.addEventListener("change", changeCurrency)
currencySelect.addEventListener("change", changeCurrency)
inputCurrency.addEventListener("input", convertValues)
