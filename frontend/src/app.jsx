import { api } from "./api";

function App() {

  const testBackend = async () => {
    try {
      const res = await api.get("/");
      console.log("Backend Response:", res.data);
      alert("Backend is working!");
    } catch (error) {
      console.log("Error:", error);
      alert("Backend connection failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Frontend Backend Test</h1>

      <button onClick={testBackend}>
        Test Backend Connection
      </button>
    </div>
  );
}

export default App;