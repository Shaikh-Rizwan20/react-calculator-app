import { useState } from 'react'
import './App.css'
import InputBox from './InputBox'
import Buttons from './Buttons'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {

  const [calVal, setCalVal] = useState("");

  const calCulation = (calTetxt) => {
    if (calTetxt === 'c') {
      setCalVal("");
    } 
    else if (calTetxt === "=") {
      try {
        const result = eval(calVal);
        setCalVal(result.toString());
      } catch {
        setCalVal("Error");
      }
    }
    else {
      setCalVal(calVal + calTetxt);
    }
  }

  
  return (
    <>
      <div className="calculator-wrapper d-flex justify-content-center align-items-center m-5">
        
        <div className="calculator-card shadow-lg p-4 rounded-4">
          
          <h3 className="text-white text-center mb-3">React Calculator</h3>

          <InputBox displayValue={calVal} />

          <Buttons className="calc-btn m-t-1" calCulation={calCulation} />
        
        </div>

      </div>
    </>
  )
}

export default App;
