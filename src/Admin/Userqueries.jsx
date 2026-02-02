import React, { useEffect, useState } from "react";
import API from "../api";

const UserQueries = () => {
  const [queries, setQueries] = useState([]);
  const [reply, setReply] = useState("");

  useEffect(() => {
    API.get("/admin/queries").then(res => setQueries(res.data));
  }, []);

  const sendReply = (id) => {
    API.put(`/admin/reply/${id}`, { reply }).then(() => {
      alert("Reply sent");
      setReply("");
    });
  };

  return (
    <>
      <h2 className="text-2xl font-bold mb-6">User Queries</h2>

      {queries.map(q => (
        <div key={q.id} className="bg-[#111] p-4 rounded mb-4">
          <p><b>User:</b> {q.username}</p>
          <p><b>Message:</b> {q.message}</p>

          <textarea
            placeholder="Reply..."
            className="w-full bg-black border border-gray-600 p-2 mt-2"
            onChange={(e) => setReply(e.target.value)}
          />

          <button
            onClick={() => sendReply(q.id)}
            className="mt-2 bg-green-600 px-4 py-2 rounded"
          >
            Send Reply
          </button>
        </div>
      ))}
    </>
  );
};

export default UserQueries;
