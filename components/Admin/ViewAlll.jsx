import axios from "axios";
import { useEffect, useState } from "react";

function ViewAlll() {
  const [drivers, setDrivers] = useState([]);

  // Fetch drivers on component mount
  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const res = await axios.get("http://localhost:2022/api/adn/drivers");
        setDrivers(res.data);
      } catch (err) {
        console.error("Error fetching drivers:", err);
        alert("Failed to load drivers");
      }
    };

    fetchDrivers();
  }, []);

  return (
    <div>
      <h2>All Registered Drivers</h2>
      {drivers.length === 0 ? (
        <p>No drivers found.</p>
      ) : (
        <table border="1">
          <thead>
            <tr>
              <th>Driver ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Cab Type</th>
              <th>Available</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map((driver) => (
              <tr key={driver.id}>
                <td>{driver.id}</td>
                <td>{driver.name}</td>
                <td>{driver.email}</td>
                <td>{driver.cabType}</td>
                <td>{driver.available ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ViewAlll;
