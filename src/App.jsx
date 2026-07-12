import React, { useState, useCallback, useEffect } from "react";
import "./App.css";

function App() {

  // State to store random string
  const [randomString, setRandomString] = useState("");

  // Function to generate random string
  const generateRandomString = useCallback(() => {

    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    let result = "";

    for (let i = 0; i < 10; i++) {
      result += characters.charAt(
        Math.floor(Math.random() * characters.length)
      );
    }

    setRandomString(result);

  }, []);

  // Automatically generate string when page loads
  useEffect(() => {
    generateRandomString();
  }, [generateRandomString]);

  return (
    <div className="container">

      <h1>Random String Generator</h1>

      <h2>{randomString}</h2>

      <button onClick={generateRandomString}>
        Generate Random String
      </button>

    </div>
  );
}

export default App;