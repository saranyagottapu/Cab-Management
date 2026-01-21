import axios from "axios";
import { useEffect, useState } from "react";

function MyBook() {
  const [bookings, setBookings] = useState([]);
  const email = localStorage.getItem("email"); 

 
  const fetchBookings = async () => {
    try {
      const response = await axios.get(`http://localhost:2022/api/hr/mybookings/${email}`);
      setBookings(response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      alert("Failed to fetch bookings");
    }
  };

 
  useEffect(() => {
    if (email) {
      fetchBookings();
    } else {
      alert("No email found in localStorage");
    }
  }, []); 

  return (
    <div>
      <h2>My Bookings</h2>
      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <table border="1">
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Pickup</th>
              <th>Drop Location</th>
              <th>Pickup Time</th>
              <th>Cab Type</th>
              <th>Driver Email</th>
              <th>Status</th>
              <th>Booking Date</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, index) => (
              <tr key={index}>
                <td>{b.empName}</td>
                <td>{b.pickup}</td>
                <td>{b.dropLocation}</td>
                <td>{b.pickupTime}</td>
                <td>{b.cabtype}</td>
                <td>{b.driverEmail}</td>
                <td>{b.status}</td>
                <td>{b.bookingDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default MyBook;
