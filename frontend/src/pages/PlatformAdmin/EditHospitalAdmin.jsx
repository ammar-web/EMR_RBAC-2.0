import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../services/api";
import Layout from "../../layout/Layout";
import "../../styles/form.css";

function EditHospitalAdmin() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [admin, setAdmin] = useState({
    hospital: {},
    name: "",
    email: "",
    permissions: {
      createDoctor: false,
      viewDoctor: false,
      deleteDoctor: false,
    },
  });

  useEffect(() => {
    loadAdmin();
  }, []);

  const loadAdmin = async () => {
    try {
      const res = await API.get(`/hospital-admin/${id}`);

      setAdmin(res.data.admin);
    } catch (err) {
      console.log(err);
      alert("Unable to load Hospital Admin");
    }
  };

  const permissionChange = (e) => {
    setAdmin({
      ...admin,
      permissions: {
        ...admin.permissions,
        [e.target.name]: e.target.checked,
      },
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/hospital-admin/${id}`, {
        permissions: admin.permissions,
      });

      alert("Permissions Edited Successfully");

      navigate("/view-hospital-admins");
    } catch (err) {
      console.log(err);
      alert("Unable to edit permissions");
    }
  };

  return (
    <Layout title="Platform Admin">
      <div className="page-container">
        <form className="form-card" onSubmit={submit}>
          <h1>Edit Hospital Admin</h1>

          <label>Hospital</label>

          <input
            value={admin.hospital?.hospitalName || ""}
            readOnly
          />

          <label>Hospital Admin Name</label>

          <input
            value={admin.name}
            readOnly
          />

          <label>Email</label>

          <input
            value={admin.email}
            readOnly
          />

          <h3 style={{ marginTop: "20px" }}>
            Permissions
          </h3>

          <label>
            <input
              type="checkbox"
              name="createDoctor"
              checked={admin.permissions.createDoctor}
              onChange={permissionChange}
            />

            Create Doctor
          </label>

          <label>
            <input
              type="checkbox"
              name="viewDoctor"
              checked={admin.permissions.viewDoctor}
              onChange={permissionChange}
            />

            View Doctor
          </label>

          <label>
            <input
              type="checkbox"
              name="deleteDoctor"
              checked={admin.permissions.deleteDoctor}
              onChange={permissionChange}
            />

            Delete Doctor
          </label>

          <button
            type="submit"
            style={{ marginTop: "20px" }}
          >
            Edit
          </button>
        </form>
      </div>
    </Layout>
  );
}

export default EditHospitalAdmin;