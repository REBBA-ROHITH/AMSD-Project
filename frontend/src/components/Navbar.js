import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const logout = () => { localStorage.clear(); navigate("/"); };
  return (
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 28px",background:"rgba(10,22,40,0.7)",backdropFilter:"blur(12px)",borderBottom:"1px solid rgba(14,165,233,0.12)"}}>
      <span style={{fontSize:"16px",fontWeight:700,color:"#fff",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Placement Portal</span>
      <button onClick={logout} style={{background:"rgba(244,63,94,0.1)",color:"#f43f5e",border:"1.5px solid rgba(244,63,94,0.25)",padding:"8px 18px",borderRadius:"8px",fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"13px",fontWeight:600,cursor:"pointer"}}>Logout</button>
    </div>
  );
}
export default Navbar;
