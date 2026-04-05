import { useNavigate } from "react-router-dom";
import "./BackButton.css";

function BackButton({ to }) {
  const navigate = useNavigate();
  return (
    <button className="btn-ghost" onClick={() => (to ? navigate(to) : navigate(-1))}>
      ← Back
    </button>
  );
}
export default BackButton;
