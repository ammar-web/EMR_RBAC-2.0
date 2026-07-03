import Layout from "../../layout/Layout";
import DashboardCard from "../../components/DashboardCard";
import { useNavigate } from "react-router-dom";
import "../../styles/dashboard.css";

function HospitalDashboard() {
  const navigate = useNavigate();

  const permissions = JSON.parse(
    localStorage.getItem("permissions") || "{}"
  );

  return (
    <Layout title="Hospital Admin">
      <div className="dashboard">
        {permissions.createDoctor && (
          <DashboardCard
            title="Create Doctor"
            onClick={() => navigate("/create-doctor")}
          />
        )}

        {permissions.viewDoctor && (
          <DashboardCard
            title="View Doctors"
            onClick={() => navigate("/view-doctors")}
          />
        )}

        {permissions.deleteDoctor && (
          <DashboardCard
            title="Delete Doctors"
            onClick={() => navigate("/delete-doctors")}
          />
        )}
      </div>
    </Layout>
  );
}

export default HospitalDashboard;