import { FaHome, FaUsers, FaChartBar, FaCog } from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">Admin</h2>

      <ul>
        <li><FaHome /> Dashboard</li>
        <li><FaUsers /> Users</li>
        <li><FaChartBar /> Analytics</li>
        <li><FaCog /> Settings</li>
      </ul>
    </div>
  );
}

export default Sidebar;