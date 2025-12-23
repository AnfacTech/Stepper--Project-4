import { useState } from "react";
import "./App.css";

function App() {
  const [step, setStep] = useState(1);

  const nextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="container">
    
      <div className="steps">
        <div className={step >= 1 ? "circle active" : "circle"}>1</div>
        <div className={step >= 2 ? "circle active" : "circle"}>2</div>
        <div className={step >= 3 ? "circle active" : "circle"}>3</div>
      </div>

      
      <div className="content">
        {step === 1 && <h2>Step One</h2>}
        {step === 2 && <h2>Hello</h2>}
        {step === 3 && <h2>Step Three</h2>}
      </div>

      
      <div className="buttons">
        <button onClick={prevStep} disabled={step === 1}>
          Previous
        </button>

        <button onClick={nextStep} disabled={step === 3}>
          Next
        </button>
      </div>
    </div>
  );
}

export default App;

