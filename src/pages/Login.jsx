import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginFailure, loginSuccess } from "../redux/authSlice";
import axios from "axios";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [role, setRole] = useState("");
  const [openDropdown, setOpenDropdown] = useState(false);
  const [isLoginForm, setIsLoginForm] = useState(true);

  const roleOption = [
    { id: "student", name: "Student" },
    { id: "teacher", name: "Teacher" },
  ];

  const submitHandler = async (e) => {
    e.preventDefault();

    if (isLoginForm) {
      if (!email || !password) {
        dispatch(loginFailure("Email and password are required"));
        return;
      }
      try {
        const response = await axios.post(`${BASE_URL}/api/auth/login`, {
          email,
          password,
        });
        dispatch(loginSuccess(response.data));
        setEmail("");
        setPassword("");
      } catch (error) {
        dispatch(loginFailure(error.response?.data?.message || "Login failed"));
      }
    } else {
      if (!name || !email || !password || !role) {
        dispatch(loginFailure("Name, Email, password and role are required"));
        return;
      }
      try {
        const response = await axios.post(`${BASE_URL}/api/auth/signup`, {
          name,
          email,
          password,
          role,
        });
        dispatch(loginSuccess(response.data));
        setEmail("");
        setPassword("");
      } catch (error) {
        dispatch(loginFailure(error.response?.data?.message || "Signup failed"));
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <form
        onSubmit={submitHandler}
        className="w-full max-w-md bg-white rounded-lg shadow-md p-6"
      >
        <h2 className="text-2xl font-semibold text-center mb-6">
          {isLoginForm ? "Login" : "Create Account"}
        </h2>

        {!isLoginForm && (
          <input
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="border rounded-md p-2 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        )}

        <input
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address"
          className="border rounded-md p-2 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Password"
          className="border rounded-md p-2 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {!isLoginForm && (
          <div className="relative mb-3">
            <div
              onClick={() => setOpenDropdown(!openDropdown)}
              className="border rounded-md p-2 cursor-pointer bg-white"
            >
              {role === "" ? "Select Role" : role}
            </div>

            {openDropdown && (
              <div className="absolute z-10 bg-white border rounded-md w-full mt-1 shadow-sm">
                {roleOption.map((r) => (
                  <div
                    key={r.id}
                    onClick={() => {
                      setRole(r.id);
                      setOpenDropdown(false);
                    }}
                    className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    {r.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {error && (
          <p className="text-red-600 text-sm text-center mb-2">{error}</p>
        )}

        <button
          type="submit"
          className="bg-blue-600 text-white w-full py-2 rounded-md hover:bg-blue-700 transition cursor-pointer"
        >
          {isLoginForm ? "Login" : "Sign Up"}
        </button>

        <p className="text-center text-sm mt-4">
          {isLoginForm ? "Don't have an account?" : "Already have an account?"}
          <span
            onClick={() => setIsLoginForm(!isLoginForm)}
            className="text-blue-600 ml-1 cursor-pointer font-medium "
          >
            {isLoginForm ? "Sign Up" : "Login"}
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
