import React, { useEffect, useState } from "react";
import {
  getAdminStats,
  getAdminUsers,
  searchAdminUsers,
  getAdminActiveUsers,
  getAdminInactiveUsers,
  changeAdminUserStatus,
  deleteAdminUser,
} from "../../services/adminService";
import { toast } from "react-toastify";

const AdminHome = () => {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");


  const loadStats = async () => {
    try
    {
      const response = await getAdminStats();
      setStats(response.data);
    }
    catch 
    {
      toast.error("Failed to load stats");
    }
  };

  // Load Users
  const loadUsers = async (pg = 0) => {
    try 
    {
      let response;

      if (search)
     {
        response = await searchAdminUsers(search, pg, 10);
     } 
      else if (filter === "ACTIVE")
    {
        response = await getAdminActiveUsers(pg, 10);
    } else if (filter === "INACTIVE")
    {
        response = await getAdminInactiveUsers(pg, 10);
    }
     else 
    {
        response = await getAdminUsers(pg, 10);
    }

      setUsers(response.data.content);
      setTotalPages(response.data.totalPages);
      setPage(pg);

    }
    catch 
    {
      toast.error("Failed to load users");
    }
  };

  useEffect(() => {
    loadStats();
    loadUsers(0);
  }, []);

  useEffect(() => {
    loadUsers(0);
  }, [search, filter]);


  const handleToggle = async (id) => {
    try
    {
      const response = await changeAdminUserStatus(id);
      console.log(response.message);
      toast.success(response.message);
      loadUsers(page);
      loadStats();
    } 
    catch 
    {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    try
    {
      const response = await deleteAdminUser(id);
      console.log(response.message);
      toast.success(response.message);
      loadUsers(page);
      loadStats();
    } 
    catch 
    {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="p-6">

      {/* stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
        <div className="bg-blue-500 text-white p-8 rounded-lg text-center font-semibold">
          <h2>Total Users Count</h2>
          <p className="text-3xl">{stats.totalUsersCount}</p>
        </div>

        <div className="bg-green-500 text-white p-8 rounded-lg text-center font-semibold">
          <h2>Active Users Count</h2>
          <p className="text-3xl">{stats.totalActiveUsersCount}</p>
        </div>

        <div className="bg-red-500 text-white p-8 rounded-lg text-center font-semibold">
          <h2>Inactive Users Count</h2>
          <p className="text-3xl">{stats.totalInactiveUsersCount}</p>
        </div>
      </div>

      {/* search + filter */}
      <div className="flex gap-4 mb-4">

        <input
          className="border p-2 w-2/4 rounded-lg font-semibold"
          placeholder="Search by user name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select className="border p-2 rounded-lg font-semibold" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="ALL">All</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>

      </div>

      {/*  table */}
      <table className="w-full border bg-white rounded-2xl shadow-md overflow-hidden">
        <thead>
          <tr className="bg-gray-200 font-semibold">
            <th className="p-4 ">User Id</th>
            <th className="p-4 ">User Name</th>
            <th className="p-4 ">Email</th>
            <th className="p-4 ">Mobile</th>
            <th className="p-4 ">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((eachUser) => (
            <tr key={eachUser.userId} className="text-center border-t hover:bg-slate-100">
              <td className="p-4">{eachUser.userId}</td>
              <td className="p-4">{eachUser.userName}</td>
              <td className="p-4">{eachUser.email}</td>
              <td className="p-4">{eachUser.mobileNumber}</td>
              <td className="flex gap-2 justify-center p-4">
                <button onClick={() => handleToggle(eachUser.userId)}
                    className={`px-4 py-2 rounded-lg text-white font-medium ${eachUser.active ? "bg-green-500 hover:bg-green-600": "bg-red-500 hover:bg-red-600"}`}>
                        {eachUser.active ? "Active" : "Inactive"}
                </button>
                <button onClick={() => handleDelete(eachUser.userId)} className="bg-red-500 hover:bg-red-700 px-2 py-1 text-white rounded-lg">
                    Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* pagination*/}
      <div className="flex justify-end gap-2 mt-4">
            <button disabled={page === 0} onClick={() => loadUsers(page - 1)} className="bg-sky-500 text-white p-2 rounded-lg disabled:bg-slate-300">
              Prev
            </button>

            <span className="bg-sky-500 text-white font-semibold p-2 rounded-lg">Page {page + 1} of {totalPages}</span>
            
            <button disabled={page + 1 === totalPages} onClick={() => loadUsers(page + 1)} className="bg-sky-500 text-white p-2 rounded-lg disabled:bg-slate-300">
              Next
            </button>
      </div>

    </div>
  );
};

export default AdminHome;