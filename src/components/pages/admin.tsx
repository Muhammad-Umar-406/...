import { useNavigate } from "react-router-dom";

function Admin() {
    const navigate = useNavigate();
    return (
        <div>
            <h1>Admin Page</h1>
            <button onClick={() => navigate("/")}>Logout</button>
        </div>
    );
}
export default Admin;