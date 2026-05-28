function App() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#0f172a",
      color: "white",
      padding: "40px",
      fontFamily: "Arial"
    }}>
      
      <h1 style={{
        fontSize: "48px",
        marginBottom: "10px"
      }}>
        🚀 Web3 AI Scout
      </h1>

      <p style={{
        color: "#94a3b8",
        marginBottom: "40px"
      }}>
        Discover and analyze Web3 projects using AI
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px"
      }}>

        <div style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "20px"
        }}>
          <h2>🔥 Total Projects</h2>
          <h1>128</h1>
        </div>

        <div style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "20px"
        }}>
          <h2>🧠 AI Analyzed</h2>
          <h1>92</h1>
        </div>

        <div style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "20px"
        }}>
          <h2>⚡ Trending</h2>
          <h1>24</h1>
        </div>

      </div>
    </div>
  );
}

export default App;