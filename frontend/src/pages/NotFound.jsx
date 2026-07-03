import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="glass" style={{ padding: "40px", textAlign: "center" }}>
        <h1>404</h1>
        <p>Page Not Found</p>

        <button
          onClick={() => navigate("/")}
          style={{
            marginTop: "20px",
            padding: "12px 20px",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Go Home
        </button>
      </div>
    </div>
  );
}

export default NotFound;