import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import Layout from "../../layout/Layout";
import "../../styles/form.css";

function CreateHospitalAdmin() {
  const navigate = useNavigate();

  const [hospitals, setHospitals] = useState([]);

  const [form, setForm] = useState({
    hospital: "",
    name: "",
    email: "",
    password: "",
    permissions: {
      createDoctor: false,
      viewDoctor: false,
      deleteDoctor: false,
    },
  });

  useEffect(() => {
    loadHospitals();
  }, []);

  const loadHospitals = async () => {
    try {
      const res = await API.get("/hospitals");
      setHospitals(res.data.hospitals);
    } catch (err) {
      console.log(err);
      alert("Unable to load hospitals");
    }
  };

  const changeHandler = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const permissionHandler = (e) => {
    setForm({
      ...form,
      permissions: {
        ...form.permissions,
        [e.target.name]: e.target.checked,
      },
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    console.log("========== CREATE HOSPITAL ADMIN ==========");
    console.log(form);

    try {
      const res = await API.post("/hospital-admin", form);

      console.log("SUCCESS");
      console.log(res.data);

      alert("Hospital Admin Created Successfully");

      navigate("/view-hospital-admins");
    } catch (err) {
      console.log("ERROR");
      console.log(err);

      if (err.response) {
        console.log(err.response.data);
        alert(err.response.data.message);
      } else {
        alert(err.message);
      }
    }
  };

  return (
    <Layout title="Platform Admin">
      <div className="page-container">
        <form
          className="form-card"
          onSubmit={submitHandler}
        >
          <h1>Create Hospital Admin</h1>

          <select
            name="hospital"
            value={form.hospital}
            onChange={changeHandler}
            required
          >
            <option value="">Select Hospital</option>

            {hospitals.map((hospital) => (
              <option
                key={hospital._id}
                value={hospital._id}
              >
                {hospital.hospitalName}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="name"
            placeholder="Hospital Admin Name"
            value={form.name}
            onChange={changeHandler}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={changeHandler}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={changeHandler}
            required
          />

          <h3>Permissions</h3>

          <label className="permission-item">
            <input
              type="checkbox"
              name="createDoctor"
              checked={form.permissions.createDoctor}
              onChange={permissionHandler}
            />
            Create Doctor
          </label>

          <label className="permission-item">
            <input
              type="checkbox"
              name="viewDoctor"
              checked={form.permissions.viewDoctor}
              onChange={permissionHandler}
            />
            View Doctor
          </label>

          <label className="permission-item">
            <input
              type="checkbox"
              name="deleteDoctor"
              checked={form.permissions.deleteDoctor}
              onChange={permissionHandler}
            />
            Delete Doctor
          </label>

          <button type="submit">
            Create Hospital Admin
          </button>
        </form>
      </div>
    </Layout>
  );
}

export default CreateHospitalAdmin;