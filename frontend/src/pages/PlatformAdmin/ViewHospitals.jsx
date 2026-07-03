import { useEffect, useState } from "react";
import API from "../../services/api";
import Layout from "../../layout/Layout";
import "../../styles/table.css";

function ViewHospitals() {
  const [hospitals, setHospitals] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await API.get("/hospitals");
    setHospitals(res.data.hospitals);
  };

  return (
    <Layout title="Platform Admin">
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Hospital Name</th>
              <th>Address</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {hospitals.map((h, index) => (
              <tr key={h._id}>
                <td>{index + 1}</td>
                <td>{h.hospitalName}</td>
                <td>{h.address}</td>
                <td>{h.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default ViewHospitals;