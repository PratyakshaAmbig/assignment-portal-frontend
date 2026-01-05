import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setAssignments } from "../redux/assignmentSlice";
import StudentAssignmentList from "../components/StudentAssignmentList";
import axios from "axios";
import React from "react";
import { BASE_URL } from "../utils/constants";
import { logout } from "../redux/authSlice";

export default function StudentDashboard() {
  const dispatch = useDispatch();
  const assignments = useSelector((state) => state.assignment.list);
  const token = localStorage.getItem("token");

  const getAllAssignment = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/api/assignments`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      dispatch(setAssignments(response.data));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllAssignment();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Student Dashboard
        </h1>
        <button
          onClick={() => dispatch(logout())}
          className="mt-3 sm:mt-0 bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition cursor-pointer"
        >
          Logout
        </button>
      </div>

      <StudentAssignmentList assignments={assignments} />
    </div>
  );
}
