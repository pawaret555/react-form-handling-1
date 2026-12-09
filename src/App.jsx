import { useState } from "react";

import "./App.css";

function App() {
  const [textResult, setTextResult] = useState("Greeting Message")
  const [inputText, setInputText] = useState("")
  return (
    <div className="App">
      <div className="greeting-container">{textResult}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input id="greeting-message" type="text" onChange = {(e)=> setInputText(e.target.value)} />
        
      </div>

      <div className="buttons">
        <button onClick={() => { setTextResult (inputText)}}>Update text</button>
      </div>
    </div>
  );
}

export default App;
