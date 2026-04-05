import { useState, createContext, useContext } from "react";
const ThemeContext = createContext();

function DisplayName({ name, age }) {
  return (
    <div style={{ border: "1px solid green", padding: 10, margin: 5 }}>
      <h3>Child A — Props</h3>
      <p>Name: <strong>{name}</strong></p>
      <p>Age:  <strong>{age}</strong></p>
    </div>
  );
}


function NameInput({ onNameChange }) {
  return (
    <div style={{ border: "1px solid blue", padding: 10, margin: 5 }}>
      <h3>Child B — Callback (Child → Parent)</h3>
      <input
        placeholder="Type a name"
        onChange={(e) => onNameChange(e.target.value)}
      />
      <p>Typing here updates the parent's state.</p>
    </div>
  );
}


function ThemeDisplay() {
  const { theme } = useContext(ThemeContext);
  return (
    <div
      style={{
        background: theme === "dark" ? "#333" : "#f0f0f0",
        color:      theme === "dark" ? "#fff" : "#000",
        padding: 10, margin: 5
      }}
    >
      <h3>Child C — Context</h3>
      <p>Current Theme: <strong>{theme}</strong></p>
    </div>
  );
}

function ThemeToggleButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <div style={{ border: "1px solid orange", padding: 10, margin: 5 }}>
      <h3>Child D — Context (also reads & triggers)</h3>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
}

function SiblingA({ onMessage }) {
  return (
    <div style={{ border: "1px solid purple", padding: 10, margin: 5 }}>
      <h3>Sibling A — Sends Message</h3>
      <button onClick={() => onMessage("Hello from Sibling A! 👋")}>
        Send Message
      </button>
    </div>
  );
}

function SiblingB({ message }) {
  return (
    <div style={{ border: "1px solid red", padding: 10, margin: 5 }}>
      <h3>Sibling B — Receives Message</h3>
      <p>{message || "No message yet."}</p>
    </div>
  );
}

export default function App() {
  const [name,    setName]    = useState("Alice");
  const [age]                 = useState(22);
  const [theme,   setTheme]   = useState("light");
  const [message, setMessage] = useState("");

  const toggleTheme = () =>
    setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div style={{ padding: 20 }}>
        <h1>Sharing Data Between Components</h1>

        
        <h2>1. Props (Parent → Child)</h2>
        <DisplayName name={name} age={age} />

        <hr />

        
        <h2>2. Callback (Child → Parent)</h2>
        <p>Parent sees: <strong>{name}</strong></p>
        <NameInput onNameChange={setName} />

        <hr />

        
        <h2>3. Context API (Global Sharing)</h2>
        <ThemeDisplay />
        <ThemeToggleButton />

        <hr />

        
        <h2>4. Sibling Sharing (via Parent)</h2>
        <SiblingA onMessage={setMessage} />
        <SiblingB message={message} />
      </div>
    </ThemeContext.Provider>
  );
}