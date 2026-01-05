import axios from "axios";
import React, { useState } from "react";
import { BASE_URL } from "../utils/constants";

const AssignmentForm = ({getAllAssignment}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  const token = localStorage.getItem("token");

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!title || !description || !dueDate) {
      alert("All fields are required");
      return;
    }

    try {
      await axios.post(
        `${BASE_URL}/api/assignments`,
        { title, description, dueDate },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      getAllAssignment();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={submitHandler}
      className="bg-white p-5 rounded-lg shadow-sm mb-6"
    >
      <h2 className="text-lg font-semibold mb-4 text-gray-700 ">
        Create Assignment
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <input
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          type="date"
          className="border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-500 cursor-pointer"
        />
      </div>

      <button
        type="submit"
        className="mt-4 bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition cursor-pointer"
      >
        Create Assignment
      </button>
    </form>
  );
};

export default AssignmentForm;
