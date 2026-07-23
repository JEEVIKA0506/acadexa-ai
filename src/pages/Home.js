function Home() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "60px",
        backgroundColor: "#f4f8fb",
        minHeight: "100vh",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ color: "#2563eb" }}>MemoryVerse AI</h1>

      <h2>Smart Digital Identity Assistant</h2>

      <p>
        Organize your certificates, resumes, projects and internships using AI.
      </p>

      <button
        style={{
          backgroundColor: "#2563eb",
          color: "white",
          padding: "12px 25px",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Upload Documents
      </button>
    </div>
  );
}

export default Home;