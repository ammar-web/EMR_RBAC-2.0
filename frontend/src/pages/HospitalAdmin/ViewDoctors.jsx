import { useEffect, useState } from "react";
import API from "../../services/api";
import Layout from "../../layout/Layout";
import "../../styles/table.css";

function ViewDoctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data.doctors);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Layout title="Hospital Admin">
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Doctor Name</th>
            </tr>
          </thead>

          <tbody>
            {doctors.map((doctor, index) => (
              <tr key={doctor._id}>
                <td>{index + 1}</td>
                <td>{doctor.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default ViewDoctors;