import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../config";

const Showreview = () => {
  const { hotelName } = useParams();
  const [reviews, setReviews] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    axios
      .get(`${API_URL}/hotels`)
      .then((response) => {
        const matched = response.data.find(
          (h) => h.hotelName.toLowerCase() === hotelName.toLowerCase()
        );
        if (matched) {
          setReviews(matched.reviews || []);
        } else {
          setErrorMessage("Hotel not found");
        }
      })
      .catch((error) => {
        setErrorMessage("Something went Wrong");
      });
  }, [hotelName]);

  return (
    <div className="container" style={{ marginTop: "50px", marginBottom: "50px" }}>
      {errorMessage && (
        <div className="alert alert-danger text-center" role="alert" style={{ maxWidth: "500px", margin: "0 auto 20px auto" }}>
          {errorMessage}
        </div>
      )}
      
      <div
        className="card text-center"
        style={{
          width: "500px",
          maxWidth: "100%",
          margin: "0 auto",
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          padding: "40px 30px",
          borderRadius: "8px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          border: "none"
        }}
      >
        <h2
          style={{
            fontFamily: "cursive",
            color: "brown",
            fontWeight: "bold",
            marginBottom: "30px"
          }}
        >
          Customers' Reviews
        </h2>

        {reviews.length === 0 ? (
          <div style={{ color: "grey", fontStyle: "italic", padding: "20px" }}>
            No reviews yet for this hotel.
          </div>
        ) : (
          <div className="d-flex flex-column gap-3">
            {reviews.map((rev, index) => (
              <div
                key={index}
                className="review-capsule text-center"
              >
                {rev}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Showreview;
