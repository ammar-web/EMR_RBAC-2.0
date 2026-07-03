import Layout from "../../layout/Layout";
import DashboardCard from "../../components/DashboardCard";
import { useNavigate } from "react-router-dom";
import "../../styles/dashboard.css";

function PlatformDashboard() {
  const navigate = useNavigate();

  return (
    <Layout title="Platform Admin">
      <div className="dashboard">

        <DashboardCard
          title="Create Hospital"
          onClick={() => navigate("/create-hospital")}
        />

        <DashboardCard
          title="Create Hospital Admin"
          onClick={() => navigate("/create-hospital-admin")}
        />

        <DashboardCard
          title="View Hospitals"
          onClick={() => navigate("/view-hospitals")}
        />

        <DashboardCard
          title="View Hospital Admins"
          onClick={() => navigate("/view-hospital-admins")}
        />

      </div>
    </Layout>
  );
}

export default PlatformDashboard;