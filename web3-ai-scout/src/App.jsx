import { useState } from "react";

function App() {
  const [search, setSearch] = useState("");
  const [projects, setProjects] = useState([
    {
      name: "Uniswap",
      score: 95,
      risk: "Low Risk",
      chain: "Ethereum",
      category: "DeFi",
      description: "Leading decentralized exchange with strong liquidity and ecosystem trust.",
    },
    {
      name: "Polygon",
      score: 91,
      risk: "Low Risk",
      chain: "Polygon",
      category: "Layer 2",
      description: "Scalable blockchain ecosystem used by many Web3 apps and brands.",
    },
    {
      name: "LayerZero",
      score: 86,
      risk: "Medium Risk",
      chain: "Omnichain",
      category: "Bridge",
      description: "Cross-chain messaging protocol for moving data between blockchains.",
    },
  ]);

  async function analyzeProject() {
  if (!search.trim()) {
    alert("Enter project name");
    return;
  }

  try {
    const response = await fetch(
      `http://localhost:5000/api/project/${search.toLowerCase()}`
    );

    const data = await response.json();

    if (data.error) {
      alert("Project not found. Try lowercase coin id like uniswap, aave, chainlink.");
      return;
    }

    const newProject = {
      name: data.name,
      score: data.score,
      risk: data.risk,
      chain: "Ethereum",
      category: data.symbol.toUpperCase(),
      description: `${data.description} Price: $${data.price}. Market Cap: $${data.marketCap.toLocaleString()}`,
    };

    setProjects([newProject, ...projects]);
    setSearch("");
  } catch (error) {
    alert("Backend not running. Start backend first.");
  }
}
function clearProjects() {
  setProjects([]);
}
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "white",
        display: "flex",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <aside
        style={{
          width: "260px",
          background: "#0f172a",
          padding: "32px",
          borderRight: "1px solid #1e293b",
        }}
      >
        <h2>🚀 Web3 AI Scout</h2>
        <nav style={{ marginTop: "40px", color: "#cbd5e1", lineHeight: "34px" }}>
          <p>Dashboard</p>
          <p>Projects</p>
          <p>AI Scores</p>
          <p>Reports</p>
        </nav>
      </aside>

      <main style={{ flex: 1, padding: "48px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "20px" }}>
          <div>
            <h1 style={{ fontSize: "44px", margin: 0 }}>
              AI Web3 Project Analyzer
            </h1>
            <p style={{ color: "#94a3b8", fontSize: "18px" }}>
              Discover, score and review Web3 projects faster.
            </p>
          </div>

          <button
            onClick={analyzeProject}
            style={{
              height: "52px",
              background: "#7c3aed",
              color: "white",
              border: "none",
              padding: "0 28px",
              borderRadius: "16px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            🧠 AI Analyze
          </button>
          <button
  onClick={clearProjects}
  style={{
    height: "52px",
    background: "#dc2626",
    color: "white",
    border: "none",
    padding: "0 28px",
    borderRadius: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  }}
>
  Clear All
</button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px",
            marginTop: "36px",
          }}
        >
          <Stat title="Total Projects" value={projects.length} />
          <Stat
            title="Average AI Score"
            value={`${Math.floor(
              projects.reduce((sum, p) => sum + p.score, 0) / projects.length
            )}/100`}
          />
          <Stat title="Low Risk" value={projects.filter((p) => p.risk === "Low Risk").length} />
          <Stat title="High Risk" value={projects.filter((p) => p.risk === "High Risk").length} />
        </div>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Enter project name, e.g. Aave"
          style={{
            marginTop: "34px",
            width: "100%",
            padding: "18px",
            borderRadius: "16px",
            border: "1px solid #334155",
            background: "#0f172a",
            color: "white",
            fontSize: "16px",
          }}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          {projects.map((project, index) => (
            <div
              key={index}
              style={{
                background: "#111827",
                border: "1px solid #334155",
                borderRadius: "22px",
                padding: "26px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h2 style={{ margin: 0 }}>{project.name}</h2>
                <h2 style={{ margin: 0, color: "#a78bfa" }}>{project.score}/100</h2>
              </div>

              <p style={{ color: "#94a3b8", lineHeight: "26px" }}>
                {project.description}
              </p>

              <p><strong>Category:</strong> {project.category}</p>
              <p><strong>Chain:</strong> {project.chain}</p>

              <span
                style={{
                  display: "inline-block",
                  marginTop: "12px",
                  padding: "10px 16px",
                  borderRadius: "999px",
                  background:
                    project.risk === "Low Risk"
                      ? "#16a34a"
                      : project.risk === "Medium Risk"
                      ? "#f59e0b"
                      : "#dc2626",
                  fontWeight: "bold",
                }}
              >
                {project.risk}
              </span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

function Stat({ title, value }) {
  return (
    <div
      style={{
        background: "#111827",
        border: "1px solid #334155",
        borderRadius: "22px",
        padding: "26px",
        textAlign: "center",
      }}
    >
      <p style={{ color: "#cbd5e1" }}>{title}</p>
      <h1>{value}</h1>
    </div>
  );
}

export default App;