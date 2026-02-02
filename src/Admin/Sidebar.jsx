import { useNavigate } from "react-router-dom";

const Sidebar = ({ setPage }) => {


  const navigate = useNavigate();
  return (
    <aside className="w-64 bg-[#111] p-6">
      <h1 className="text-2xl font-bold mb-8">Admin Panel</h1>

      <ul className="space-y-4">
        <li onClick={() => setPage("users")} className="cursor-pointer hover:text-green-400">
          👥 Users
        </li>
        <li onClick={() => setPage("queries")} className="cursor-pointer hover:text-green-400">
          📩 User Queries
        </li>
        <li onClick={() => setPage("upload")} className="cursor-pointer hover:text-green-400">
          🎵 Upload Song
        </li>
        <li onClick={() => setPage("songs")} className="cursor-pointer hover:text-green-400">
          🎶 Songs List
        </li>
        <li
          onClick={() => navigate("/login")}
          className="cursor-pointer hover:text-green-400"
        >
          🚪 GoTOLogin
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
