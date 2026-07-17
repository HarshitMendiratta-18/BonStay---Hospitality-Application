import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosLib from "axios"; // Using standard axios
import { API_URL } from "../config";

const Addreview = () => {
  const { hotelName } = useParams();
  const navigate = useNavigate();

  const [hotelId, setHotelId] = useState(null);

  // State to hold the form details
  const [state, setState] = useState({
    Reviews: "",
  });

  // State to hold validation errors
  const [formErrors, setFormErrors] = useState({
    Reviews: "",
  });

  // State variable to capture success/error messages
  const [Message, setMessage] = useState("");

  // State variable to indicate whether user has given values to all mandatory fields
  const [mandatory, setMandatory] = useState(false);

  // State variable used to disable button
  const [valid, setValid] = useState(false);

  // Fetch hotels list to get the ID matching the URL parameter
  useEffect(() => {
    axiosLib
      .get(`${API_URL}/hotels`)
      .then((response) => {
        const matched = response.data.find(
          (h) => h.hotelName.toLowerCase() === hotelName.toLowerCase()
        );
        if (matched) {
          setHotelId(matched.id);
        }
      })
      .catch((error) => {
        console.error("Error fetching hotels", error);
      });
  }, [hotelName]);

  const change = (event) => {
    const { name, value } = event.target;
    setState((prevState) => {
      const nextState = { ...prevState, [name]: value };
      
      let error = "";
      if (!value.trim()) {
        error = "field is required";
      }

      setFormErrors({ Reviews: error });
      setValid(value.trim() !== "" && error === "");
      
      return nextState;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("");
    setMandatory(false);

    if (!state.Reviews.trim()) {
      setMandatory(true);
      return;
    }

    if (!hotelId) {
      setMessage("Something went wrong");
      return;
    }

    // Payload has the review state
    const payload = {
      Reviews: state.Reviews,
    };

    axiosLib
      .patch(`${API_URL}/hotels/${hotelId}`, payload)
      .then((response) => {
        setMessage("Review is successfully added.");
        setTimeout(() => {
          navigate("/hotels");
        }, 1500);
      })
      .catch((error) => {
        setMessage("Something went wrong");
      });
  };

  return (
    <>
      <div>
        <div
          className="container mt-3 text-start p-5"
          style={{ width: "80%", maxWidth: "600px", fontSize: "14px" }}
        >
          <div className="row p-3">
            <div className="col-12" style={{ backgroundColor: "#ebe7e7", padding: "30px", borderRadius: "8px", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
              <form onSubmit={handleSubmit} style={{ marginRight: "20px", marginLeft: "20px" }}>
                <div
                  className="navbar-brand"
                  style={{
                    color: "brown",
                    textAlign: "center",
                    fontFamily: "sans-serif",
                    fontWeight: "bolder",
                    paddingTop: "10px",
                    fontSize: "2em",
                  }}
                >
                  Your Reviews Means a Lot for Us
                </div>
                <br />
                <div className="mb-2 mt-2">
                  <label className="form-label" style={{ color: "brown", fontWeight: "bold" }}>
                    Add your Review:
                  </label>
                  <textarea
                    className="form-control"
                    name="Reviews"
                    rows="4"
                    cols="20"
                    maxLength="100"
                    value={state.Reviews}
                    onChange={change}
                  ></textarea>
                  {formErrors.Reviews && (
                    <span className="text-danger" style={{ fontSize: "12px" }}>
                      {formErrors.Reviews}
                    </span>
                  )}
                </div>
                <br />
                <button
                  type="submit"
                  className="btn mb-2 d-block text-white"
                  disabled={!valid}
                  style={{ backgroundColor: "#88685e", width: "100%" }}
                >
                  Add Review
                </button>
                <br />
                
                {mandatory && (
                  <div data-testid="mandatory" className="text-danger" style={{ fontWeight: "bold", textAlign: "center" }}>
                    Enter all the form fields
                  </div>
                )}
                
                {Message && (
                  <div data-testid="Message" className="text-danger" style={{ fontWeight: "bold", textAlign: "center" }}>
                    {Message}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Addreview;
