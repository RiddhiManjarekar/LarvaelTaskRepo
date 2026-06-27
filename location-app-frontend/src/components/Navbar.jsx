import { useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const logout = () => {

        localStorage.clear();

        navigate("/");

    };

    return (

        <nav className="navbar">

            <div>

                <h2>📍 Location Management System</h2>

            </div>

            <div className="nav-right">

                <span>

                    Welcome,

                    <strong> {user?.name}</strong>

                </span>

                <button
                    className="logout-btn"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

        </nav>

    );

}

export default Navbar;