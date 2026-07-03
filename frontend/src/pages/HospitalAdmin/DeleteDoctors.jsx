import { useEffect, useState } from "react";
import API from "../../services/api";
import Layout from "../../layout/Layout";
import "../../styles/table.css";

function DeleteDoctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    const res = await API.get("/doctors");
    setDoctors(res.data.doctors);
  };

  const deleteDoctor = async (id) => {
    await API.delete(`/doctors/${id}`);

    loadDoctors();
  };

  return (
    <Layout title="Hospital Admin">
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Doctor Name</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {doctors.map((doctor, index) => (
              <tr key={doctor._id}>
                <td>{index + 1}</td>

                <td>{doctor.name}</td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteDoctor(doctor._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default DeleteDoctors;