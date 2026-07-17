import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";

const Hotels = () => {
  const navigate = useNavigate();
  const [Hotels, sethotel] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    axios
      .get(`${API_URL}/hotels`)
      .then((response) => {
        sethotel(response.data);
      })
      .catch((error) => {
        setErrorMessage("Something went Wrong");
      });
  }, []);

  return (
    <div className="container" style={{ maxWidth: "900px", marginTop: "20px", marginBottom: "50px" }}>
      {errorMessage && (
        <div className="alert alert-danger text-center" role="alert">
          {errorMessage}
        </div>
      )}
      
      {Hotels.map((hotel) => (
        <div
          key={hotel.id}
          className="card mb-4"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.92)",
            border: "none",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            padding: "20px"
          }}
        >
          <div className="row align-items-center">
            {/* Circular Image Container */}
            <div className="col-md-3 text-center">
              <img
                src={`/${hotel.imageUrl}`}
                alt={hotel.hotelName}
                style={{
                  width: "150px",
                  height: "150px",
                  borderRadius: "50%",
                  border: "5px solid #eaeaea",
                  objectFit: "cover",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
                }}
              />
            </div>
            
            {/* Hotel Details Container */}
            <div className="col-md-6 text-start">
              <h3 style={{ color: "brown", fontWeight: "bold", fontFamily: "cursive" }}>
                {hotel.hotelName}
              </h3>
              <p className="mb-1">
                <strong>City:</strong> {hotel.city}
              </p>
              <p className="mb-1">
                <strong>Amenities:</strong> {hotel.amenities}
              </p>
              <p className="mb-1">
                <strong>Address:</strong> {hotel.address}
              </p>
              <p className="mb-1">
                <strong>Contact No:</strong> {hotel.phoneNo}
              </p>
            </div>
            
            {/* Actions Buttons Container */}
            <div className="col-md-3 text-center d-flex flex-column gap-2">
              <button
                className="btn btn-success btn-lg float-right text-white"
                type="button"
                style={{
                  backgroundColor: "#88685e",
                  border: "none",
                  fontSize: "16px",
                  fontWeight: "bold"
                }}
                onClick={() => navigate(`/bookRoom/${hotel.hotelName}`)}
              >
                Book A Room
              </button>
              
              <button
                className="btn btn-success btn-lg float-right text-white"
                type="button"
                style={{
                  backgroundColor: "#88685e",
                  border: "none",
                  fontSize: "16px",
                  fontWeight: "bold"
                }}
                onClick={() => navigate(`/addReview/${hotel.hotelName}`)}
              >
                Add Review
              </button>
              
              <button
                className="btn btn-success btn-lg float-right text-white"
                type="button"
                style={{
                  backgroundColor: "#88685e",
                  border: "none",
                  fontSize: "16px",
                  fontWeight: "bold"
                }}
                onClick={() => navigate(`/viewReview/${hotel.hotelName}`)}
              >
                View Review
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Hotels;
