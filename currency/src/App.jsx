import { useState,useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
const[amount,setamount]=useState(1);
const[fromcurr,setfromcurr]=useState("USD");
const[tocurr,settocurr]=useState("IND");
const[converted,setconverted]=useState(null);
const[exchangerate,setexcchangerate]=useState(null);
useEffect(()=>{
    const getexchange= async()=>{
        try{
            let url = `https://api.exchangerate-api.com/v4/latest/${fromcurr}`;
            const response= await axios.get(url);
            console.log(response);
            setexcchangerate( response.data.rates[tocurr]);

        }
        catch(error){
             console.error("Error fetching exchange rate:", error);
        }
        
    };
    getexchange();
},[fromcurr,tocurr]);
useEffect(()=>{
    if(exchangerate!=null)
    {
        setconverted((amount*exchangerate).toFixed(2));
    }
},[amount,exchangerate]);
const handlechange=(e)=>{
   const value=parseFloat(e.target.value);
   setamount(isNaN(value)? 0: value); 
}
const handleformcurr=(e)=>{
    setfromcurr(e.target.value);
}

const handletocurr=(e)=>{
    settocurr(e.target.value);
}
    return (
        <>
            <div className="currency-cov">
                <div className="box">    </div>
                <div className="data">
                    <h1>Currency Cnverter</h1>
                    <div className="input-con">
                        <label htmlFor="amt">Amout:</label>
                        <input type="number" id="amt"onChange={handlechange} value={amount} />
                    </div>
                    <div className="input-con">
                        <label>Form Currency:</label>
                        <select id="fromcurrency" onChange={handleformcurr} value={fromcurr}>
                           <option value="USD">USD - United States Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="JPY">JPY - Japanese Yen</option>
              <option value="AUD">AUD - Australian Dollar</option>
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="CNY">CNY - Chinese Yuan</option>
              <option value="INR">INR - Indian Rupee</option>
              <option value="BRL">BRL - Brazilian Real</option>
              <option value="CHF">CHF - Swiss Franc</option>
                        </select>
                    </div>
                    <div className="input-con">
                        <label>TO Currency:</label>
                        <select id="TOcurrency" onChange={handletocurr} value={tocurr}>
                           <option value="USD">USD - United States Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="JPY">JPY - Japanese Yen</option>
              <option value="AUD">AUD - Australian Dollar</option>
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="CNY">CNY - Chinese Yuan</option>
              <option value="INR">INR - Indian Rupee</option>
              <option value="BRL">BRL - Brazilian Real</option>
              <option value="CHF">CHF - Swiss Franc</option>
                        </select>
                    </div>
                    <div className="result">
                        <p>{amount} {fromcurr} is equal to  {converted} {tocurr}</p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default App;
