import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { API_URL } from "../config";

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  
  // State to hold the form details
  const [state, setState] = useState({
    userid: "",
    password: "",
  });

  // State to hold validation errors
  const [formErrors, setFormErrors] = useState({
    userid: "",
    password: "",
  });

  // State variable to enable/disable button
  const [valid, setValid] = useState(false);

  // State variable to capture success/error messages
  const [Message, setMessage] = useState("");

  // Validate form fields
  const validateField = (name, value, currentState) => {
    let error = "";
    const updatedState = { ...currentState, [name]: value };

    if (name === "userid") {
      if (!value.trim()) {
        error = "field is required";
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
      updatedState.userid.trim() !== "" &&
      updatedState.password.trim() !== "" &&
      updatedErrors.userid === "" &&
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
    setMessage("");

    if (!state.userid || !state.password) {
      setMessage("Enter all the form fields");
      return;
    }

    axios
      .get(`${API_URL}/users`)
      .then((response) => {
        const users = response.data;
        const matchedUser = users.find(
          (u) =>
            (u.name === state.userid || u.email === state.userid || String(u.id) === state.userid) &&
            u.password === state.password
        );

        if (matchedUser) {
          setMessage("user logged in successfully.");
          localStorage.setItem("userName", matchedUser.name);
          onLogin(matchedUser.id);
          setTimeout(() => {
            navigate("/home");
          }, 1000);
        } else {
          setMessage("Error while logging in");
        }
      })
      .catch((error) => {
        setMessage("Error while logging in");
      });
  };

  return (
    <>
      <br />
      <div className="row">
        <div>
          <br />
          <div
            className="cards card"
            style={{
              backgroundColor: "lavender",
              width: "500px",
              marginLeft: "auto",
              marginRight: "auto",
              marginBottom: "100px",
              padding: "20px",
              borderRadius: "8px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
            }}
          >
            <div className="card-body">
              <div className="row p-3">
                <div style={{ backgroundColor: "#ebe7e7", padding: "20px", borderRadius: "4px" }}>
                  <form onSubmit={handleSubmit}>
                    <h3
                      style={{
                        textAlign: "center",
                        fontFamily: "revert-layer",
                        color: "brown",
                        marginBottom: "20px"
                      }}
                    >
                      BonStay with Us
                    </h3>
                    
                    <div className="mb-2 mt-2">
                      <label className="form-label" style={{ fontWeight: "bold" }}>UserId:</label>
                      <input
                        type="text"
                        className="form-control"
                        name="userid"
                        value={state.userid}
                        onChange={change}
                      />
                      {formErrors.userid && (
                        <span className="text-danger" style={{ fontSize: "12px" }}>
                          {formErrors.userid}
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
                      style={{
                        backgroundColor: "#88685e",
                        paddingRight: "20px",
                        paddingLeft: "15px",
                        width: "100%"
                      }}
                    >
                      Login
                    </button>
                    
                    <br />
                    
                    {Message && (
                      <div data-testid="Message" className="text-danger" style={{ fontWeight: "bold", textAlign: "center", marginBottom: "10px" }}>
                        {Message}
                      </div>
                    )}
                    
                    <div style={{ textAlign: "center", fontSize: "14px" }}>
                      <Link to="/register" style={{ color: "#88685e", textDecoration: "none" }}>
                        Sign Up to create a new account.
                      </Link>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
