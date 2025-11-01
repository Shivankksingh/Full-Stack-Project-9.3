import React, { useEffect, useState } from "react";

function App() {
  const [backendMessage, setBackendMessage] = useState("");

  useEffect(() => {
    fetch("http://<YOUR-BACKEND-ALB-DNS>:5000/")
      .then((res) => res.json())
      .then((data) => setBackendMessage(data.message))
      .catch(() => setBackendMessage("❌ Could not connect to backend"));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "5rem" }}>
      <h1>🌐 AWS Full Stack Deployment with Load Balancer</h1>
      <p>{backendMessage}</p>
    </div>
  );
}

export default App;
