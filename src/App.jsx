import { useCallback, useEffect, useState, useRef } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [cursorActive, setCursorActive] = useState(false);

  const passwordRef = useRef(null);

  const generatePassword = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+";
    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * str.length);
      pass += str.charAt(index);
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  useEffect(() => {
    generatePassword();
  }, [length, numberAllowed, charAllowed]);

  const copyPasswordToClipboard = () => {
    window.navigator.clipboard.writeText(password);
    passwordRef.current?.select();
  };

  const handleGenerateClick = () => {
    generatePassword();

    // Temporarily change cursor
    setCursorActive(true);
    setTimeout(() => setCursorActive(false), 300); // resets after 300ms
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 h-screen flex flex-col items-center justify-center text-white p-6">
      <h1 className="text-4xl font-bold mb-6 text-teal-400">
        Password Generator
      </h1>

      <div className="bg-gray-700 p-6 rounded-2xl shadow-xl w-full max-w-md">
        {/* Password Box */}
        <div className="flex items-center mb-4">
          <input
            type="text"
            value={password}
            placeholder="Password"
            readOnly
            ref={passwordRef}
            className="flex-1 p-2 rounded-l-md bg-gray-900 text-lg outline-none"
          />
          <button
            onClick={copyPasswordToClipboard}
            className="px-4 py-2 bg-teal-500 hover:bg-teal-600 rounded-r-md text-white font-semibold"
          >
            Copy
          </button>
        </div>

        {/* Controls */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="font-medium">Length: {length}</label>
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="w-2/3 accent-teal-500"
            />
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={() => setNumberAllowed((prev) => !prev)}
              className="accent-teal-500"
            />
            <label>Include Numbers</label>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={charAllowed}
              onChange={() => setCharAllowed((prev) => !prev)}
              className="accent-teal-500"
            />
            <label>Include Special Characters</label>
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerateClick}
          className={`mt-6 w-full py-3 rounded-xl font-bold transition ${
            cursorActive
              ? "cursor-wait bg-teal-400 text-gray-900"
              : "cursor-pointer bg-teal-600 hover:bg-teal-500"
          }`}
        >
          Generate New Password
        </button>
      </div>
    </div>
  );
}

export default App;
