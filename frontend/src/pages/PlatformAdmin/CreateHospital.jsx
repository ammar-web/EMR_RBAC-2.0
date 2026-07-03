import { useState } from "react";
import API from "../../services/api";
import Sidebar from "../../components/Sidebar";
import "../../styles/form.css";
import { useNavigate } from "react-router-dom";

function CreateHospital() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    hospitalName: "",
    address: "",
    status: "Active",
  });

  const change = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/hospitals", data);

      navigate("/view-hospitals");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Error creating hospital");
    }
  };

  return (
    <>
      <Sidebar title="Platform Admin" />

      <div className="page-container">
        <form className="form-card" onSubmit={submit}>
          <h1>Create Hospital</h1>

          <input
            name="hospitalName"
            placeholder="Hospital Name"
            value={data.hospitalName}
            onChange={change}
            required
          />

          <input
            name="address"
            placeholder="Address"
            value={data.address}
            onChange={change}
            required
          />

          <select
            name="status"
            value={data.status}
            onChange={change}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button type="submit">Create Hospital</button>
        </form>
      </div>
    </>
  );
}

export default CreateHospital;