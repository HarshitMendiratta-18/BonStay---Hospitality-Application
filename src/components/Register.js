import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { API_URL } from "../config";
import welcomeImg from "./welcome.jpg";

const Register = () => {
  const navigate = useNavigate();

  // State to hold the form details
  const [state, setState] = useState({
    name: "",
    address: "",
    phoneNo: "",
    email: "",
    password: "",
  });

  // State to hold validation errors
  const [formErrors, setFormErrors] = useState({
    name: "",
    address: "",
    phoneNo: "",
    email: "",
    password: "",
  });

  // State variable used to disable the button
  const [valid, setValid] = useState(false);

  // State variable to indicate whether user has given values to all mandatory fields
  const [mandatory, setMandatory] = useState(false);

  // State variable to capture success/error message
  const [successMessage, setSuccessMessage] = useState("");

  const validateField = (name, value, currentState) => {
    let error = "";
    const updatedState = { ...currentState, [name]: value };

    if (name === "name") {
      if (!value.trim()) {
        error = "field is required";
      } else if (value.length < 3) {
        error = "Name should have at least 3 characters";
      }
    }

    if (name === "address") {
      if (!value.trim()) {
        error = "field is required";
      }
    }

    if (name === "phoneNo") {
      if (!value.trim()) {
        error = "field is required";
      } else if (!/^\d{10}$/.test(value)) {
        error = "Phone number should have 10 digits";
      }
    }

    if (name === "email") {
      if (!value.trim()) {
        error = "field is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error = "Email should be in basic email format";
      }
    }

    if (name === "password") {
      if (!value.trim()) {
        error = "field is required";
      } else if (value.length < 8 || value.length > 12) {
        error = "Password length should be between 8 and 12 characters";
      }
    }

    const updatedErrors = { ...formErrors, [name]: error };

    // Check if the form is overall valid
    const isFormValid =
      updatedState.name.trim() !== "" &&
      updatedState.address.trim() !== "" &&
      updatedState.phoneNo.trim() !== "" &&
      updatedState.email.trim() !== "" &&
      updatedState.password.trim() !== "" &&
      updatedErrors.name === "" &&
      updatedErrors.address === "" &&
      updatedErrors.phoneNo === "" &&
      updatedErrors.email === "" &&
      updatedErrors.password === "";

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
    setSuccessMessage("");
    setMandatory(false);

    // Check if all fields are entered
    const allEntered =
      state.name.trim() !== "" &&
      state.address.trim() !== "" &&
      state.phoneNo.trim() !== "" &&
      state.email.trim() !== "" &&
      state.password.trim() !== "";

    if (!allEntered) {
      setMandatory(true);
      return;
    }

    axios
      .post(`${API_URL}/users`, state)
      .then((response) => {
        setSuccessMessage("User registered successfully with the id " + response.data.id);
        setTimeout(() => {
          navigate("/login");
        }, 1500);
      })
      .catch((error) => {
        setSuccessMessage("Error while registering user");
      });
  };

  return (
    <>
      <div>
        <div
          className="container mt-3 text-start p-5"
          style={{ width: "90%", maxWidth: "1000px", fontSize: "14px" }}
        >
          <div
            className="row card"
            style={{
              display: "flex",
              flexDirection: "row",
              borderRadius: "8px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              padding: "0"
            }}
          >
            <div className="col-lg-6" style={{ padding: "0" }}>
              <img
                src={welcomeImg}
                alt="Welcome to BonStay"
                style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: "450px" }}
              />
            </div>
            <div className="col-lg-6" style={{ backgroundColor: "#ebe7e7", padding: "40px" }}>
              <form onSubmit={handleSubmit}>
                <h3
                  style={{
                    textAlign: "center",
                    color: "brown",
                    fontWeight: "bold",
                    marginBottom: "20px"
                  }}
                >
                  Register
                </h3>

                <div className="mb-2 mt-2">
                  <label className="form-label" style={{ fontWeight: "bold" }}>Name:</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={state.name}
                    onChange={change}
                  />
                  {formErrors.name && (
                    <span className="text-danger" style={{ fontSize: "12px" }}>
                      {formErrors.name}
                    </span>
                  )}
                </div>

                <div className="mb-2 mt-2">
                  <label className="form-label" style={{ fontWeight: "bold" }}>Address:</label>
                  <input
                    type="text"
                    className="form-control"
                    name="address"
                    value={state.address}
                    onChange={change}
                  />
                  {formErrors.address && (
                    <span className="text-danger" style={{ fontSize: "12px" }}>
                      {formErrors.address}
                    </span>
                  )}
                </div>

                <div className="mb-2 mt-2">
                  <label className="form-label" style={{ fontWeight: "bold" }}>PhoneNo:</label>
                  <input
                    type="text"
                    className="form-control"
                    name="phoneNo"
                    value={state.phoneNo}
                    onChange={change}
                  />
                  {formErrors.phoneNo && (
                    <span className="text-danger" style={{ fontSize: "12px" }}>
                      {formErrors.phoneNo}
                    </span>
                  )}
                </div>

                <div className="mb-2 mt-2">
                  <label className="form-label" style={{ fontWeight: "bold" }}>Email:</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={state.email}
                    onChange={change}
                  />
                  {formErrors.email && (
                    <span className="text-danger" style={{ fontSize: "12px" }}>
                      {formErrors.email}
                    </span>
                  )}
                </div>

                <div className="mb-2">
                  <label className="form-label" style={{ fontWeight: "bold" }}>Password:</label>
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    value={state.password}
                    onChange={change}
                  />
                  {formErrors.password && (
                    <span className="text-danger" style={{ fontSize: "12px" }}>
                      {formErrors.password}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn mb-2 d-block text-white"
                  disabled={!valid}
                  style={{ backgroundColor: "#88685e", width: "100%" }}
                >
                  Register
                </button>
                
                <br />

                {mandatory && (
                  <div data-testid="mandatory" className="text-danger" style={{ fontWeight: "bold", textAlign: "center", marginBottom: "10px" }}>
                    Enter all the form fields
                  </div>
                )}
                
                {successMessage && (
                  <div data-testid="successMessage" className="text-danger" style={{ fontWeight: "bold", textAlign: "center", marginBottom: "10px" }}>
                    {successMessage}
                  </div>
                )}

                <div style={{ textAlign: "center", fontSize: "14px" }}>
                  <Link to="/login" style={{ color: "#88685e", textDecoration: "none" }}>
                    Login with your existing account
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
