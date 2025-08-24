import { useState } from "react";
import axios from "axios";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("Lua");

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await axios.post("/api/generate", { prompt, language });
      setCode(res.data.code);
    } catch (e) {
      setCode("Error generating code");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <img src="/logo.png" alt="ScriptShark Logo" style={{ width: "80px", height: "80px" }} />
      <h1 style={{ fontSize: "28px", marginTop: "10px" }}>ScriptShark AI</h1>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        style={{ marginTop: "10px", padding: "5px", fontSize: "16px" }}
      >
        <option>Lua</option>
        <option>Python</option>
        <option>MicroPython</option>
        <option>JavaScript</option>
      </select>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Type your script prompt here..."
        style={{ width: "100%", height: "120px", marginTop: "10px", padding: "10px", fontSize: "16px" }}
      />

      <button
        onClick={handleGenerate}
        style={{ marginTop: "10px", padding: "10px 20px", fontSize: "16px", backgroundColor: "#0070f3", color: "white", border: "none", borderRadius: "5px" }}
      >
        {loading ? "Generating..." : "Generate Script"}
      </button>

      {code && (
        <pre style={{ marginTop: "20px", padding: "10px", backgroundColor: "#eee", borderRadius: "5px" }}>
          {code}
        </pre>
      )}
    </div>
  );
}