import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import "../styles/VendorDashboard.css";

function AdminDashboard() {

    const [locations, setLocations] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {
        fetchLocations();
    }, []);

    const fetchLocations = async () => {

        try {

            setLoading(true);

            const response = await api.get("/locations");

            setLocations(response.data);

        }
        catch (error) {

            if (error.response) {

                setError(error.response.data.message);

            } else {

                setError("Unable to connect to server.");

            }

        }
        finally {

            setLoading(false);

        }

    };

    return (

        <>

            <Navbar />

            <div className="dashboard">

                <div className="table-card">

                    <h2>All Vendor Locations</h2>

                    {
                        error &&
                        <div className="error">
                            {error}
                        </div>
                    }

                    {
                        loading ?

                            <h3>Loading Locations...</h3>

                            :

                            locations.length === 0 ?

                                <p>No Locations Found.</p>

                                :

                                <table>

                                    <thead>

                                        <tr>

                                            <th>ID</th>

                                            <th>Vendor</th>

                                            <th>Location</th>

                                            <th>Address</th>

                                            <th>Created At</th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {

                                            locations.map(location => (

                                                <tr key={location.id}>

                                                    <td>{location.id}</td>

                                                    <td>

                                                        {location.user?.name}

                                                    </td>

                                                    <td>

                                                        {location.name}

                                                    </td>

                                                    <td>

                                                        {location.address}

                                                    </td>

                                                    <td>

                                                        {
                                                            new Date(
                                                                location.created_at
                                                            ).toLocaleString()
                                                        }

                                                    </td>

                                                </tr>

                                            ))

                                        }

                                    </tbody>

                                </table>

                    }

                </div>

            </div>

        </>

    );

}

export default AdminDashboard;