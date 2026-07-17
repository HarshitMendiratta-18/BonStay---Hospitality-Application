import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { API_URL } from "../config";

const Book = () => {
  const { hotelName } = useParams();
  const navigate = useNavigate();

  const [hotelId, setHotelId] = useState(null);

  // State to hold the form details
  const [state, setState] = useState({
    startDate: "",
    endDate: "",
    noOfPersons: "",
    noOfRooms: "",
    typeOfRoom: "",
  });

  // State to hold validation errors
  const [formErrors, setFormErrors] = useState({
    startDate: "",
    endDate: "",
    noOfPersons: "",
    noOfRooms: "",
    typeOfRoom: "",
  });

  // State variable used to disable the button
  const [valid, setValid] = useState(false);

  // State variable to indicate whether user has given values to all mandatory fields
  const [mandatory, setMandatory] = useState(false);

  // State variable to capture success/error messages
  const [Message, setMessage] = useState("");

  // Fetch hotels on mount to find the correct hotel ID matching the URL parameter
  useEffect(() => {
    axios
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
        console.error("Error fetching hotels to resolve ID", error);
      });
  }, [hotelName]);

  const validateField = (name, value, currentState) => {
    let error = "";
    const updatedState = { ...currentState, [name]: value };

    // Get today's date formatted to midnight for comparison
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

    if (name === "noOfPersons") {
      if (!value) {
        error = "field is required";
      } else {
        const num = Number(value);
        if (num <= 0 || num > 5) {
          error = "No of persons should be greater than 0 and less than or equal to 5";
        }
      }
    }

    if (name === "noOfRooms") {
      if (!value) {
        error = "field is required";
      } else {
        const num = Number(value);
        if (num <= 0 || num > 3) {
          error = "No of rooms should be greater than 0 and less than or equal to 3";
        }
      }
    }

    if (name === "typeOfRoom") {
      if (!value) {
        error = "field is required";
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

    // Check if the form is overall valid
    const isFormValid =
      updatedState.startDate !== "" &&
      updatedState.endDate !== "" &&
      updatedState.noOfPersons !== "" &&
      updatedState.noOfRooms !== "" &&
      updatedState.typeOfRoom !== "" &&
      updatedErrors.startDate === "" &&
      updatedErrors.endDate === "" &&
      updatedErrors.noOfPersons === "" &&
      updatedErrors.noOfRooms === "" &&
      updatedErrors.typeOfRoom === "";

    return { error, isFormValid, updatedErrors };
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
    setMandatory(false);

    // Check if all fields are entered
    const allEntered =
      state.startDate !== "" &&
      state.endDate !== "" &&
      state.noOfPersons !== "" &&
      state.noOfRooms !== "" &&
      state.typeOfRoom !== "";

    if (!allEntered) {
      setMandatory(true);
      return;
    }

    const userId = localStorage.getItem("userId");

    const payload = {
      startDate: state.startDate,
      endDate: state.endDate,
      noOfPersons: Number(state.noOfPersons),
      noOfRooms: Number(state.noOfRooms),
      typeOfRoom: state.typeOfRoom,
      hotelName: hotelName,
      hotelId: hotelId ? Number(hotelId) : 1,
      userId: userId ? Number(userId) : 1,
    };

    axios
      .post(`${API_URL}/bookings`, payload)
      .then((response) => {
        setMessage("Booking is successfully created with bookingId: " + response.data.id);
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

                <div className="mb-2 mt-2">
                  <label className="form-label" style={{ fontWeight: "bold" }}>No Of Persons:</label>
                  <input
                    type="number"
                    className="form-control"
                    name="noOfPersons"
                    value={state.noOfPersons}
                    onChange={change}
                  />
                  {formErrors.noOfPersons && (
                    <span className="text-danger" style={{ fontSize: "12px" }}>
                      {formErrors.noOfPersons}
                    </span>
                  )}
                </div>

                <div className="mb-2 mt-2">
                  <label className="form-label" style={{ fontWeight: "bold" }}>No Of Rooms:</label>
                  <input
                    type="number"
                    className="form-control"
                    name="noOfRooms"
                    value={state.noOfRooms}
                    onChange={change}
                  />
                  {formErrors.noOfRooms && (
                    <span className="text-danger" style={{ fontSize: "12px" }}>
                      {formErrors.noOfRooms}
                    </span>
                  )}
                </div>

                <div className="mb-2">
                  <label className="form-label" style={{ fontWeight: "bold" }}>Type of Rooms:</label>
                  <select
                    name="typeOfRoom"
                    className="form-control"
                    value={state.typeOfRoom}
                    onChange={change}
                  >
                    <option value="">--select room type--</option>
                    <option value="AC">AC</option>
                    <option value="Non AC">Non AC</option>
                  </select>
                  {formErrors.typeOfRoom && (
                    <span className="text-danger" style={{ fontSize: "12px" }}>
                      {formErrors.typeOfRoom}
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
                  Book
                </button>

                {mandatory && (
                  <div data-testid="mandatory" className="text-danger" style={{ fontWeight: "bold", textAlign: "center", marginTop: "10px" }}>
                    Enter all the form fields
                  </div>
                )}

                {Message && (
                  <div data-testid="Message" className="text-danger" style={{ fontWeight: "bold", textAlign: "center", marginTop: "10px" }}>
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

export default Book;
