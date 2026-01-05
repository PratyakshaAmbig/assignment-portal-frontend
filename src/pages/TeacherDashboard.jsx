import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setAssignments } from "../redux/assignmentSlice";
import AssignmentForm from "../components/AssignmentForm";
import TeacherAssignmentList from "../components/TeacherAssignmentList";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import React from "react";
import { logout } from "../redux/authSlice";

export default function TeacherDashboard() {
  const dispatch = useDispatch();
  const assignments = useSelector((state) => state.assignment.list);
  const [filter, setFilter] = useState("All");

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

  const filteredAssignments =
    filter === "All"
      ? assignments
      : assignments.filter((a) => a.status === filter);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Teacher Dashboard
        </h1>
        <button
          onClick={() => dispatch(logout())}
          className=" cursor-pointer mt-3 sm:mt-0 bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      <AssignmentForm getAllAssignment={getAllAssignment} />

      <div className="mb-4">
        <select
          className="w-full sm:w-52 border rounded-md p-2 focus:outline-none"
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Draft</option>
          <option>Published</option>
          <option>Completed</option>
        </select>
      </div>

      <TeacherAssignmentList assignments={filteredAssignments} getAllAssignment={getAllAssignment} />
    </div>
  );
}
