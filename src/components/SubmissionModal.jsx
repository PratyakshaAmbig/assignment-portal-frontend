import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import React from "react";

export default function SubmissionModal({ assignmentId }) {
  const [submission, setSubmission] = useState(null);
  const [answer, setAnswer] = useState("");

  const token = localStorage.getItem("token");

  const getMySubmission = async () => {
    try {
      const response = await axios.get(
        `${BASE_URL}/api/submissions/my/${assignmentId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setSubmission(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getMySubmission();
  }, []);

  const submitAnswer = async (e) => {
    e.preventDefault();
    if (!answer.trim()) {
      alert("Answer required");
      return;
    }

    try {
      await axios.post(
        `${BASE_URL}/api/submissions/${assignmentId}`,
        { answer },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Submitted");
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  if (submission) {
    return (
      <div className="mt-4 bg-green-50 border border-green-200 rounded-md p-4">
        <p className="text-sm font-medium text-green-700 mb-1">
          Your Submitted Answer
        </p>
        <p className="text-gray-800 whitespace-pre-line">
          {submission.answer}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submitAnswer} className="mt-4">
      <textarea
        className="w-full border rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        rows={4}
        placeholder="Write your answer here..."
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />
      <button
        type="submit"
        className="mt-3 w-full sm:w-auto bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition cursor-pointer"
      >
        Submit Assignment
      </button>
    </form>
  );
}
