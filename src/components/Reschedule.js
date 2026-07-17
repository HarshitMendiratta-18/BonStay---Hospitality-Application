import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { API_URL } from "../config";

const Reschedule = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  // State to hold the original booking details
  const [originalBooking, setOriginalBooking] = useState(null);

  // State to hold the form details
  const [state, setState] = useState({
    startDate: "",
    endDate: "",
  });

  // State to hold validation errors
  const [formErrors, setFormErrors] = useState({
    startDate: "",
    endDate: "",
  });

  // State variable used to disable button
  const [valid, setValid] = useState(false);

  // State variable to capture success/error messages
  const [Message, setMessage] = useState("");

  // Helper to format booking ID (e.g., id: 1 -> B-000)
  const getFormattedId = (id) => {
    return "B-" + String(id - 1).padStart(3, "0");
  };

  // Fetch the target booking details
  useEffect(() => {
    axios
      .get(`${API_URL}/bookings`)
      .then((response) => {
        const bookingsList = response.data;
        const matched = bookingsList.find(
          (b) => getFormattedId(b.id) === bookingId
        );
        if (matched) {
          setOriginalBooking(matched);
          setState({
            startDate: matched.startDate,
            endDate: matched.endDate,
          });
          // Initially valid if loaded
          setValid(true);
        } else {
          setMessage("Booking not found");
        }
      })
      .catch((error) => {
        console.error("Error fetching bookings", error);
        setMessage("Something went wrong");
      });
  }, [bookingId]);

  const validateField = (name, value, currentState) => {
    let error = "";
    const updatedState = { ...currentState, [name]: value };

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (name === "startDate") {
      if (!value) {
        error = "field is required";
      } else {
        const start = new Date(value);
        start.setHours(0, 0, 0, 0);
        if (start <= today) {
          error = "Start date should be greater than today";
        }
      }
    }

    if (name === "endDate") {
      if (!value) {
        error = "field is required";
      } else {
        const end = new Date(value);
        end.setHours(0, 0, 0, 0);
        if (currentState.startDate) {
          const start = new Date(currentState.startDate);
          start.setHours(0, 0, 0, 0);
          if (end < start) {
            error = "End date should be greater than or equal to start date";
          }
        }
      }
    }

    const updatedErrors = { ...formErrors, [name]: error };

    // Cross-validate end date if start date changes
    if (name === "startDate" && currentState.endDate && value) {
      const start = new Date(value);
      start.setHours(0, 0, 0, 0);
      const end = new Date(currentState.endDate);
      end.setHours(0, 0, 0, 0);
      if (end < start) {
        updatedErrors.endDate = "End date should be greater than or equal to start date";
      } else {
        updatedErrors.endDate = "";
      }
    }

    const isFormValid =
      updatedState.startDate !== "" &&
      updatedState.endDate !== "" &&
      updatedErrors.startDate === "" &&
      updatedErrors.endDate === "";

    return { isFormValid, updatedErrors };
  };

  const change = (event) => {
    const { name, value } = event.target;
    setState((prevState) => {
      const nextState = { ...prevState, [name]: value };
      const { isFormValid, updatedErrors } = validateField(name, value, nextState);
      setFormErrors(updatedErrors);
      setValid(isFormValid);
      return nextState;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("");

    if (!state.startDate || !state.endDate) {
      setMessage("Something went wrong");
      return;
    }

    if (!originalBooking) {
      setMessage("Booking not found");
      return;
    }

    const payload = {
      ...originalBooking,
      startDate: state.startDate,
      endDate: state.endDate,
    };

    axios
      .put(`${API_URL}/bookings/${bookingId}`, payload)
      .then((response) => {
        setMessage("Reschedule is successfully done");
        setTimeout(() => {
          navigate("/bookings");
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
          style={{ width: "60%", maxWidth: "600px", fontSize: "14px" }}
        >
          <div className="row p-3">
            <div className="col-12" style={{ backgroundColor: "#ebe7e7", padding: "30px", borderRadius: "8px", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
              <form onSubmit={handleSubmit}>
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
                  Book a Room
                </div>

                <br />
                
                <div className="mb-2 mt-2">
                  <label className="form-label" style={{ fontWeight: "bold" }}>Start Date:</label>
                  <input
                    type="date"
                    className="form-control"
                    name="startDate"
                    value={state.startDate}
                    onChange={change}
                  />
                  {formErrors.startDate && (
                    <span className="text-danger" style={{ fontSize: "12px" }}>
                      {formErrors.startDate}
                    </span>
                  )}
                </div>
                
                <div className="mb-2 mt-2">
                  <label className="form-label" style={{ fontWeight: "bold" }}>End Date:</label>
                  <input
                    type="date"
                    className="form-control"
                    name="endDate"
                    value={state.endDate}
                    onChange={change}
                  />
                  {formErrors.endDate && (
                    <span className="text-danger" style={{ fontSize: "12px" }}>
                      {formErrors.endDate}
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
                  Reschedule
                </button>
                
                {Message && (
                  <div data-testid="Message" className="text-danger" style={{ fontWeight: "bold", textAlign: "center", marginTop: "10px" }}>
                    {Message}
                  </div>
                )}
                
                <br />
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Reschedule;
