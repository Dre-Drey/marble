import { useState } from "react";
import { variables, operators } from "./utils/const";
import { validateFormula } from "./utils/rules";
import "./App.css";
import { Check } from "lucide-react";

const variablesOptions = [
  {
    name: "--choose a variable",
    value: "",
    type: "",
  },
  ...variables,
];

const operatorsOptions = [
  {
    name: "--choose an operator",
    value: "",
  },
  ...operators,
];

function App() {
  const [variable, setVariable] = useState<string | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState<string | null>(null);

  const validationResult =
    variable && operator && inputValue !== null
      ? validateFormula(variable, operator, inputValue)
      : null;

  const isFormIncomplete = !variable || !operator || inputValue === null;

  return (
    <>
      <h1>Formula builder</h1>
      <div className="container">
        <label htmlFor="variable-selector">Choose a variable</label>
        <select
          id="variable-selector"
          onChange={(e) => setVariable(e.target.value)}
        >
          {variablesOptions.map((variable) => (
            <option value={variable.value}>{variable.name}</option>
          ))}
        </select>
        <label htmlFor="operator-selector">Choose an operator</label>
        <select
          id="operator-selector"
          onChange={(e) => setOperator(e.target.value)}
        >
          {operatorsOptions.map((operator) => (
            <option value={operator.value}>{operator.name}</option>
          ))}
        </select>
        <label>Enter a value</label>
        <input
          type="text"
          required
          onChange={(e) => setInputValue(e.target.value)}
        />
      </div>
      {isFormIncomplete && (
        <p className="error">
          Variable, operator et valeur are required requis.
        </p>
      )}
      {validationResult?.valid === true ? (
        <div className="valid-formula">
          <Check className="check-icon" />
          Formula is valid
        </div>
      ) : (
        <p className="error">{validationResult?.error}</p>
      )}
    </>
  );
}

export default App;
