import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminTopBar.css";

function AdminTopBar({ title }) {
  const navigate = useNavigate();
  const logout = () => { localStorage.removeItem("adminToken"); navigate("/"); };
  return (
    <div className="admin-topbar-bar">
      <button className="btn-ghost" style={{background:"rgba(14,165,233,0.1)",color:"#0ea5e9",border:"1.5px solid rgba(14,165,233,0.3)",padding:"8px 16px",borderRadius:"8px",fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"13px",fontWeight:600,cursor:"pointer"}} onClick={() => navigate(-1)}>← Back</button>
      <h2>{title}</h2>
      <button className="logout-btn" style={{background:"rgba(244,63,94,0.1)",color:"#f43f5e",border:"1.5px solid rgba(244,63,94,0.25)",padding:"8px 16px",borderRadius:"8px",fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"13px",fontWeight:600,cursor:"pointer"}} onClick={logout}>Logout</button>
    </div>
  );
}
export default AdminTopBar;
