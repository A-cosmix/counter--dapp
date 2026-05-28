import { useMemo, useState } from "react";

const projects = [
  {
    name: "Uniswap",
    category: "DeFi",
    chain: "Ethereum",
    score: 95,
    risk: "Low",
    status: "Active",
    summary: "Leading decentralized exchange with strong liquidity and ecosystem trust.",
  },
  {
    name: "Polygon",
    category: "Layer 2",
    chain: "Polygon",
    score: 91,
    risk: "Low",
    status: "Active",
    summary: "Scalable blockchain ecosystem used by many Web3 apps and brands.",
  },
  {
    name: "LayerZero",
    category: "Bridge",
    chain: "Omnichain",
    score: 86,
    risk: "Medium",
    status: "Active",
    summary: "Cross-chain messaging protocol for moving data between blockchains.",
  },
  {
    name: "Random Quest Project",
    category: "Quest",
    chain: "Multi-chain",
    score: 48,
    risk: "High",
    status: "Weak",
    summary: "Low public information and weak community signals. Needs review.",
  },
];

function badgeColor(type) {
  if (type === "Low" || type === "Active") return "#22c55e";
  if (type === "Medium") return "#f59e0b";
  return "#ef4444";
}

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchSearch =
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.category.toLowerCase().includes(search.toLowerCase()) ||
        project.chain.toLowerCase().includes(search.toLowerCase());

      const matchCategory = category === "All" || project.category === category;

      return matchSearch && matchCategory;
    });
  }, [search, category]);

  const avgScore = Math.round(
    projects.reduce((sum, project) => sum + project.score, 0) / projects.length
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #020617, #0f172a, #111827)",
        color: "white",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ display: "flex" }}>
        <aside
          style={{
            width: "230px",
            minHeight: "100vh",
            background: "rgba(15, 23, 42, 0.9)",
            borderRight: "1px solid rgba(148, 163, 184, 0.2)",
            padding: "24px",
          }}
        >
          <h2 style={{ marginBottom: "30px" }}>🚀 Web3 AI Scout</h2>

          <p style={{ color: "#94a3b8" }}>Dashboard</p>
          <p style={{ color: "#94a3b8" }}>Projects</p>
          <p style={{ color: "#94a3b8" }}>AI Scores</p>
          <p style={{ color: "#94a3b8" }}>Reports</p>
        </aside>

        <main style={{ flex: 1, padding: "35px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "20px",
              alignItems: "center",
              marginBottom: "30px",
            }}
          >
            <div>
              <h1 style={{ fontSize: "42px", marginBottom: "8px" }}>
                AI Web3 Project Analyzer
              </h1>
              <p style={{ color: "#94a3b8" }}>
                Discover, score and review Web3 projects faster.
              </p>
            </div>

            <button
              onClick={() => alert("AI analysis demo completed ✅")}
              style={{
                background: "#7c3aed",
                color: "white",
                border: "none",
                borderRadius: "14px",
                padding: "14px 22px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              🧠 AI Analyze
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "18px",
              marginBottom: "28px",
            }}
          >
            <div style={statCardStyle}>
              <p>Total Projects</p>
              <h1>{projects.length}</h1>
            </div>

            <div style={statCardStyle}>
              <p>Average AI Score</p>
              <h1>{avgScore}/100</h1>
            </div>

            <div style={statCardStyle}>
              <p>Low Risk</p>
              <h1>{projects.filter((p) => p.risk === "Low").length}</h1>
            </div>

            <div style={statCardStyle}>
              <p>High Risk</p>
              <h1>{projects.filter((p) => p.risk === "High").length}</h1>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "14px",
              marginBottom: "25px",
              flexWrap: "wrap",
            }}
          >
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search project, chain or category..."
              style={{
                flex: 1,
                minWidth: "260px",
                background: "#1e293b",
                color: "white",
                border: "1px solid rgba(148, 163, 184, 0.25)",
                borderRadius: "14px",
                padding: "14px",
                outline: "none",
              }}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                background: "#1e293b",
                color: "white",
                border: "1px solid rgba(148, 163, 184, 0.25)",
                borderRadius: "14px",
                padding: "14px",
                outline: "none",
              }}
            >
              <option>All</option>
              <option>DeFi</option>
              <option>Layer 2</option>
              <option>Bridge</option>
              <option>Quest</option>
            </select>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            {filteredProjects.map((project) => (
              <div key={project.name} style={projectCardStyle}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "12px",
                  }}
                >
                  <h2>{project.name}</h2>
                  <strong style={{ color: "#a78bfa" }}>{project.score}/100</strong>
                </div>

                <p style={{ color: "#94a3b8" }}>{project.summary}</p>

                <p>Category: {project.category}</p>
                <p>Chain: {project.chain}</p>

                <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
                  <span style={badgeStyle(project.risk)}>{project.risk} Risk</span>
                  <span style={badgeStyle(project.status)}>{project.status}</span>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

const statCardStyle = {
  background: "rgba(30, 41, 59, 0.9)",
  padding: "20px",
  borderRadius: "20px",
  border: "1px solid rgba(148, 163, 184, 0.18)",
};

const projectCardStyle = {
  background: "rgba(30, 41, 59, 0.9)",
  padding: "22px",
  borderRadius: "22px",
  border: "1px solid rgba(148, 163, 184, 0.18)",
};

const badgeStyle = (type) => ({
  background: badgeColor(type),
  color: "white",
  padding: "7px 12px",
  borderRadius: "999px",
  fontSize: "13px",
  fontWeight: "bold",
});

export default App;