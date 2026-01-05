import { useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import React from "react";

export default function TeacherAssignmentList({ assignments,getAllAssignment }) {
  const [submissions, setSubmissions] = useState([]);
  const [activeAssignment, setActiveAssignment] = useState(null);

  const token = localStorage.getItem("token");

  const viewSubmissions = async (assignmentId) => {
    try {
      const response = await axios.get(
        `${BASE_URL}/api/submissions/assignment/${assignmentId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSubmissions(response.data);
      setActiveAssignment(assignmentId);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteDraft = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/api/assignments/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Draft deleted");
      getAllAssignment();
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(
        `${BASE_URL}/api/assignments/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      getAllAssignment();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {assignments.map((a) => (
        <div
          key={a._id}
          className="bg-white p-5 rounded-lg shadow-sm border"
        >
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-semibold">{a.title}</h3>
            <span className="text-sm px-3 py-1 rounded-full bg-gray-200">
              {a.status}
            </span>
          </div>

          <div className="flex flex-wrap gap-3 mt-3">
            {a.status === "Draft" && (
              <>
                <button
                  onClick={() => updateStatus(a._id, "Published")}
                  className="bg-blue-600 text-white px-4 py-1 rounded-md cursor-pointer"
                >
                  Publish
                </button>
                <button
                  onClick={() => deleteDraft(a._id)}
                  className="text-red-600 cursor-pointer"
                >
                  Delete
                </button>
              </>
            )}

            {a.status === "Published" && (
              <button
                onClick={() => updateStatus(a._id, "Completed")}
                className="bg-green-600 text-white px-4 py-1 rounded-md cursor-pointer"
              >
                Complete
              </button>
            )}

            <button
              onClick={() => viewSubmissions(a._id)}
              className="text-blue-600 underline cursor-pointer"
            >
              View Submissions
            </button>
          </div>

          {activeAssignment === a._id && submissions.length > 0 && (
            <div className="mt-4 border-t pt-3">
              <h4 className="font-semibold mb-2">Submissions</h4>
              {submissions.map((s) => (
                <div
                  key={s._id}
                  className="border rounded-md p-3 mb-2 bg-gray-50"
                >
                  <p>
                    <b>Student:</b> {s.student.name}
                  </p>
                  <p className="mt-1">
                    <b>Answer:</b> {s.answer}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(s.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
