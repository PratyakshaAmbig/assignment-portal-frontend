import SubmissionModal from "./SubmissionModal";
import React from "react";

export default function StudentAssignmentList({ assignments }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {assignments.map((a) => (
        <div
          key={a._id}
          className="bg-white rounded-lg shadow-sm border p-5 hover:shadow-md transition"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-1">
            {a.title}
          </h3>
          <p className="text-gray-600 mb-4">{a.description}</p>

          <SubmissionModal assignmentId={a._id} />
        </div>
      ))}
    </div>
  );
}
