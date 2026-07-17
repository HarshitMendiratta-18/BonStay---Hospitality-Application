import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";

const Bookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  
  // State to capture error message when get bookings fails
  const [errMsg, setErrMessage] = useState("");
  
  // State to capture success message when delete booking succeeds
  const [deleteSuccess, setDeleteSuccess] = useState("");

  const userId = localStorage.getItem("userId");

  // Helper to format date to M/D/YYYY without timezone shifting
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const year = parts[0];
      const month = parseInt(parts[1], 10);
      const day = parseInt(parts[2], 10);
      return `${month}/${day}/${year}`;
    }
    return dateStr;
  };

  // Helper to format booking ID (e.g., id: 1 -> B-000)
  const getFormattedId = (id) => {
    return "B-" + String(id - 1).padStart(3, "0");
  };

  const fetchBookings = () => {
    axios
      .get(`${API_URL}/bookings`)
      .then((response) => {
        const userBookings = response.data.filter(
          (b) => Number(b.userId) === Number(userId)
        );
        setBookings(userBookings);
      })
      .catch((error) => {
        setErrMessage("Something went Wrong");
      });
  };

  useEffect(() => {
    if (userId) {
      fetchBookings();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  // Function to delete the booking with given ID
  const handleAction = (id) => {
    axios
      .delete(`${API_URL}/bookings/${id}`)
      .then(() => {
        const successMsg = `The booking for Booking ID : ${id} is deleted`;
        setDeleteSuccess(successMsg);
        alert(successMsg);
        fetchBookings(); // Reload list
      })
      .catch(() => {
        alert("Something went wrong");
      });
  };

  return (
    <div className="container" style={{ marginTop: "20px", marginBottom: "50px" }}>
      <h2 className="text-center text-white mb-4" style={{ fontFamily: "cursive", fontWeight: "bold" }}>
        My Bookings
      </h2>

      {errMsg && (
        <div className="alert alert-danger text-center" role="alert">
          {errMsg}
        </div>
      )}

      {deleteSuccess && (
        <div className="alert alert-success text-center" role="alert">
          {deleteSuccess}
        </div>
      )}

      {bookings.length === 0 && !errMsg && (
        <div className="text-center text-white p-5 bg-dark-subtle rounded-3" style={{ opacity: 0.8 }}>
          <h4>No bookings found.</h4>
        </div>
      )}

      <div className="row justify-content-center gap-4">
        {bookings.map((booking) => {
          const formattedId = getFormattedId(booking.id);
          return (
            <div
              key={booking.id}
              className="card col-md-5 p-0"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                border: "none",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                maxWidth: "400px"
              }}
            >
              <div className="card-body p-4 text-center">
                <h3 className="card-title font-weight-bold mb-3" style={{ color: "brown", fontWeight: "bold" }}>
                  {formattedId}
                </h3>
                
                <div className="text-start mb-4" style={{ fontSize: "15px" }}>
                  <p className="mb-2">
                    <strong>Hotel Name:</strong> {booking.hotelName}
                  </p>
                  <p className="mb-2">
                    <strong>Start Date:</strong> {formatDate(booking.startDate)}
                  </p>
                  <p className="mb-2">
                    <strong>End Date:</strong> {formatDate(booking.endDate)}
                  </p>
                  <div className="d-flex justify-content-between mb-2">
                    <span>
                      <strong>No of Persons:</strong> {booking.noOfPersons}
                    </span>
                    <span>
                      <strong>No of Rooms:</strong> {booking.noOfRooms}
                    </span>
                  </div>
                  <p className="mb-0">
                    <strong>Type of Room:</strong> {booking.typeOfRoom}
                  </p>
                </div>

                <div className="d-flex flex-column gap-2">
                  <button
                    className="btn text-white py-2"
                    data-testid="Reschedule-button"
                    style={{ backgroundColor: "#88685e", border: "none", fontWeight: "bold" }}
                    onClick={() => navigate(`/reschedule/${formattedId}`)}
                  >
                    Reschedule
                  </button>
                  
                  <button
                    className="btn text-white py-2"
                    data-testid="delete-button"
                    style={{ backgroundColor: "#88685e", border: "none", fontWeight: "bold" }}
                    onClick={() => handleAction(booking.id)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Bookings;
