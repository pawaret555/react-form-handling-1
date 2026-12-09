import "./App.css";
import { useState } from "react";
function App() {
  const [Message,setMessage] = useState("Greeting Message")
  const [inputValue,setInputValue] = useState("")
  return (
    <div className="App">
      <div className="greeting-container">{Message}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input id="greeting-message" type="text" value = {inputValue} onChange={(event) => {setInputValue(event.target.value)}} />
      </div>

      <div className="buttons">
        <button onClick={()=> setMessage(inputValue)}>Update text</button>
      </div>
    </div>
  );
}

export default App;
