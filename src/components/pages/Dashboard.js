import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import ChartSection from "../components/ChartSection";
import Table from "../components/Table";

function Dashboard() {
  return (
    <div className="dashboard">

      <Sidebar />

      <div className="main">

        <Navbar />

        <div className="stats">
          <StatCard title="Users" value="1,245" />
          <StatCard title="Revenue" value="$34,200" />
          <StatCard title="Orders" value="845" />
          <StatCard title="Growth" value="18%" />
        </div>

        <ChartSection />

        <Table />

      </div>
    </div>
  );
}

export default Dashboard;