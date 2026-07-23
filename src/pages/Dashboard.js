function Dashboard() {
  return (
    <div className="container mt-5">
      <h1 className="text-primary">MemoryVerse AI</h1>
      <h4 className="mb-4">Dashboard</h4>

      <div className="row">

        <div className="col-md-3">
          <div className="card shadow p-3">
            <h5>Documents</h5>
            <h2>0</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow p-3">
            <h5>Certificates</h5>
            <h2>0</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow p-3">
            <h5>Projects</h5>
            <h2>0</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow p-3">
            <h5>Internships</h5>
            <h2>0</h2>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;