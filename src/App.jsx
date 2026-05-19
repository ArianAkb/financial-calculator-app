import { useState } from "react";
import { calculateInvestmentResults } from "./util/investment.js";
import Header from "./Header.jsx";
import Input from "./Input.jsx";
import ResultsTable from "./resultsTable.jsx";

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 100,
    annualInvestment: 50,
    expectedReturn: 200,
    duration: 10,
  });
  const resultsData = calculateInvestmentResults(userInput);
  const inputIsValid = userInput.duration >= 1;
  function handleUserInput(inputIdentifier, newValue) {
    setUserInput((prevUserInput) => {
      const updatedValue = newValue === "" ? "" : +newValue;
      return {
        ...prevUserInput,
        [inputIdentifier]: updatedValue,
      };
    });
  }

  return (
    <>
      <Header />
      <Input userInput={userInput} onChangeInput={handleUserInput} />
      {inputIsValid ? (
        <ResultsTable resultsData={resultsData} />
      ) : (
        <p className="center">
          Input Is Invalid! (Make Sure The Duration Is Greater Than 0.)
        </p>
      )}
    </>
  );
}

export default App;
