import {useState, useEffect} from 'react';
import "App.css";

function App () {
  const [amount, setAmount] =useState(1);
  const [fromCurrency, setFromCurrency] = useState("KES");
  const [toCurrency, setToCurrency] = useState("USD");
  const [rate, setRates] = useState({});
  const [result, setResult] = useState("");

  const currencies = ["USD", "GBP", "EUR", "KES"];


  useEffect(() => {
    fetch (`https://open.er-api.com/v6/latest${fromCurrency}`)
    .then((response => response.json()))
    .then((data))
    setRates(data.rates);
  }
)
.catch((console.error()));

const convertedCurrency = () => {
  if (rates[toCurrency]) {
    const convertedAmount = amount * rates [toCurrency];
    setResult(convertedAmount);
  }
}
};

return (
<div className = "container">
  <h1>Redian Currency Converter</h1>
    <input
    type = "number"
    value = {amount}
    onChange ={(e) =>  setAmount(e.target.value)}
    placeholder = "ENTER AMOUNT"
    />

<div className = "select-currency">
  <select
   value = {fromCurrency}
   onChange = {(e) => setFromCurrency(e.target.value)}
   >
    {currencies.map ((currency) => (
      <option key = {currency} > {currency}</option>
    ))};
   </select>

   <select 
   value = {toCurrency}
   onChange = {(e) => setToCurrency(e.target.value)}
   >
   {currencies.map (
    (currency) => (
    <option key = {currency} > {currency}</option>
   ))}
   </select>
</div>

<button onClick = {convertedCurrency}>Convert</button>

<h2> {result}</h2>
</div>
);


export default App
