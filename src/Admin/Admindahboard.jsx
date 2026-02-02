import React, { useState } from "react";

import Sidebar from "./Sidebar";


import axios from "axios";
import UsersList from "./Userlist";
import UserQueries from "./userqueries";
import AdminUpload from "./Adminupload";
import SongsList from "./SongList";
import AdminRoute from "./AdminRoute";




const AdminDashboard = () => {
  const [page, setPage] = useState("users");

  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar setPage={setPage} />

      <div className="flex-1 p-6">
        {page === "users" && <UsersList />}
        {page === "queries" && <UserQueries />}
        {page === "upload" && <AdminUpload />}
        {page === "songs" && <SongsList />}
        {page === "Logout" && <AdminRoute />}
      </div>
    </div>
  );
};

export default AdminDashboard;
