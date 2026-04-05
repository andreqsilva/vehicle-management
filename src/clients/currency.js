import axios from "axios";

const getCurrency = async () => {
    try {
        const response = await axios.get('https://economia.awesomeapi.com.br/json/last/USD-BRL');
        const currency = response.data.USDBRL.bid;
        
        return Number(currency);
    } catch (error) {
        try {
            const fallback = await axios.get('https://api.frankfurter.app/latest?from=USD&to=BRL');
            const currency = fallback.data.rates.BRL;
            return Number(currency);
        } catch (fellbackError) {
            const error = new Error('Failed to fetch currency data');
            error.status = 500;
            error.code = 'CURRENCY_FETCH_ERROR';
            throw error;
        }
    }
}

export { getCurrency };