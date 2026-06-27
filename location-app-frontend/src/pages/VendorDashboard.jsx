import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import "../styles/VendorDashboard.css";

function VendorDashboard() {

    const [locations, setLocations] = useState([]);

    const [loading, setLoading] = useState(false);

    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");

    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({

        name: "",

        address: ""

    });

    useEffect(() => {

        fetchLocations();

    }, []);

    const fetchLocations = async () => {

        try {

            setLoading(true);

            const res = await api.get("/vendor-locations");

            setLocations(res.data);

        }

        catch (error) {

            setError("Unable to fetch locations.");

        }

        finally {

            setLoading(false);

        }

    };

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!formData.name || !formData.address) {

            setError("All fields are required.");

            return;

        }

        try {

            setSaving(true);

            setError("");

            if (editingId) {

                await api.put(

                    `/locations/${editingId}`,

                    formData

                );

            }

            else {

                await api.post(

                    "/locations",

                    formData

                );

            }

            setFormData({

                name: "",

                address: ""

            });

            setEditingId(null);

            fetchLocations();

        }

        catch (error) {

            if (error.response) {

                setError(error.response.data.message);

            }

            else {

                setError("Something went wrong.");

            }

        }

        finally {

            setSaving(false);

        }

    };

    const editLocation = (location) => {

        setEditingId(location.id);

        setFormData({

            name: location.name,

            address: location.address

        });

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    };

    const deleteLocation = async (id) => {

        const confirmDelete = window.confirm(

            "Delete this location?"

        );

        if (!confirmDelete) return;

        try {

            await api.delete(`/locations/${id}`);

            fetchLocations();

        }

        catch {

            alert("Unable to delete.");

        }

    };

    return (

        <>

            <Navbar />

            <div className="dashboard">

                <div className="form-card">

                    <h2>

                        {

                            editingId

                                ?

                                "Update Location"

                                :

                                "Add New Location"

                        }

                    </h2>

                    {

                        error &&

                        <div className="error">

                            {error}

                        </div>

                    }

                    <form onSubmit={handleSubmit}>

                        <input

                            type="text"

                            name="name"

                            placeholder="Location Name"

                            value={formData.name}

                            onChange={handleChange}

                        />

                        <textarea

                            name="address"

                            placeholder="Location Address"

                            value={formData.address}

                            onChange={handleChange}

                        />

                        <div className="button-group">

                            <button

                                type="submit"

                                disabled={saving}

                            >

                                {

                                    saving

                                        ?

                                        "Saving..."

                                        :

                                        editingId

                                            ?

                                            "Update"

                                            :

                                            "Add"

                                }

                            </button>

                            {

                                editingId &&

                                <button

                                    type="button"

                                    className="cancel"

                                    onClick={() => {

                                        setEditingId(null);

                                        setFormData({

                                            name: "",

                                            address: ""

                                        });

                                    }}

                                >

                                    Cancel

                                </button>

                            }

                        </div>

                    </form>

                </div>

                <div className="table-card">

                    <h2>

                        My Locations

                    </h2>

                    {

                        loading

                            ?

                            <h3>Loading...</h3>

                            :

                            locations.length === 0

                                ?

                                <p>No Locations Added Yet.</p>

                                :

                                <table>

                                    <thead>

                                        <tr>

                                            <th>ID</th>

                                            <th>Name</th>

                                            <th>Address</th>

                                            <th>Actions</th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {

                                            locations.map(location => (

                                                <tr key={location.id}>

                                                    <td>

                                                        {location.id}

                                                    </td>

                                                    <td>

                                                        {location.name}

                                                    </td>

                                                    <td>

                                                        {location.address}

                                                    </td>

                                                    <td>

                                                        <button

                                                            className="edit-btn"

                                                            onClick={() =>

                                                                editLocation(location)

                                                            }

                                                        >

                                                            Edit

                                                        </button>

                                                        <button

                                                            className="delete-btn"

                                                            onClick={() =>

                                                                deleteLocation(location.id)

                                                            }

                                                        >

                                                            Delete

                                                        </button>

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

export default VendorDashboard;