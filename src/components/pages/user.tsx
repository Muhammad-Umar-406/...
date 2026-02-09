import { useNavigate } from "react-router-dom";

function User() {
    const navigate = useNavigate();
    return (
        <div>
            <h1>User Page</h1>
            <button onClick={() => navigate("/")}>Logout</button>
        </div>
    );
}
export default User;