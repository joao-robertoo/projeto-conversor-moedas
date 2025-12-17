const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")

const currencySelectFrom = document.querySelector(".currency-select-from")//codigo mudado

// ----------------------------------------------------

const currencies = {
    real: {
        name: "Real Brasileiro",
        symbol: "BRL",
        locale: "pt-BR",
        image: "./assets/real.png",
        rate: 1
    },
    dolar: {
        name: "Dólar Americano",
        symbol: "USD",
        locale: "en-US",
        image: "./assets/dolar.png",
        rate: 5.2
    },
    euro: {
        name: "Euro",
        symbol: "EUR",
        locale: "de-DE",
        image: "./assets/euro.png",
        rate: 6.2
    },
    libra: {
        name: "Libra Esterlina",
        symbol: "GBP",
        locale: "en-GB",
        image: "./assets/libra.png",
        rate: 6.5
    },
    bitcoin: {
        name: "Bitcoin",
        symbol: "BTC",
        image: "./assets/bitcoin.png",
        rate: 300000
    }
}

//------------------------------------------------------

function convertValues() {
    const inputValue = document.querySelector(".input-currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueConverted = document.querySelector(".currency-value")

    const fromCurrency = currencies[currencySelectFrom.value]
    const toCurrency = currencies[currencySelect.value]

    let result

    // Se a moeda de origem for Real
    if (currencySelectFrom.value === "real") {
        result = inputValue / toCurrency.rate
    } else {
        // moeda → real
        result = inputValue * fromCurrency.rate
    }

    // Valor de origem
    if (fromCurrency.symbol === "BTC") {
        currencyValueToConvert.innerText =
            inputValue + " BTC"
    } else {
        currencyValueToConvert.innerHTML =
            new Intl.NumberFormat(fromCurrency.locale, {
                style: "currency",
                currency: fromCurrency.symbol
            }).format(inputValue)
    }

    // Valor convertido
    if (toCurrency.symbol === "BTC") {
        currencyValueConverted.innerText =
            result.toFixed(6) + " BTC"
    } else {
        currencyValueConverted.innerHTML =
            new Intl.NumberFormat(toCurrency.locale, {
                style: "currency",
                currency: toCurrency.symbol
            }).format(result)
    }
}

function changeCurrency() {
    const from = currencies[currencySelectFrom.value]
    const to = currencies[currencySelect.value]

    document.querySelector(".from-img").src = from.image
    document.querySelector(".from-name").innerText = from.name

    document.querySelector(".currency-img").src = to.image
    document.getElementById("currency-name").innerText = to.name

    convertValues()
}

currencySelectFrom.addEventListener("change", changeCurrency)
currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValues)
