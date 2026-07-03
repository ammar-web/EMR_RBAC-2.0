import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import Layout from "../../layout/Layout";
import "../../styles/table.css";

function ViewHospitalAdmins() {
  const [admins, setAdmins] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadAdmins();
  }, []);

  const loadAdmins = async () => {
    try {
      const res = await API.get("/hospital-admin");
      setAdmins(res.data.admins);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Layout title="Platform Admin">
      <div className="table-container">
        <h2 className="table-title">Hospital Admin List</h2>

        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Hospital</th>
              <th>Hospital Admin</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {admins.length > 0 ? (
              admins.map((admin, index) => (
                <tr key={admin._id}>
                  <td>{index + 1}</td>

                  <td>
                    {admin.hospital
                      ? admin.hospital.hospitalName
                      : "N/A"}
                  </td>

                  <td>{admin.name}</td>

                  <td>{admin.email}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() =>
                        navigate(
                          `/edit-hospital-admin/${admin._id}`
                        )
                      }
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  No Hospital Admins Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default ViewHospitalAdmins;