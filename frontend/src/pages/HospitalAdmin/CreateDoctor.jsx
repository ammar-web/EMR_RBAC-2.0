import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import Layout from "../../layout/Layout";
import "../../styles/form.css";

function CreateDoctor() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const changeHandler = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await API.post("/doctors", form);

      navigate("/hospital-dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Unable to create doctor");
    }
  };

  return (
    <Layout title="Hospital Admin">
      <div className="page-container">
        <form className="form-card" onSubmit={submitHandler}>
          <h1>Create Doctor</h1>

          <input
            name="name"
            placeholder="Doctor Name"
            value={form.name}
            onChange={changeHandler}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Doctor Email"
            value={form.email}
            onChange={changeHandler}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Doctor Password"
            value={form.password}
            onChange={changeHandler}
            required
          />

          <button>Create Doctor</button>
        </form>
      </div>
    </Layout>
  );
}

export default CreateDoctor;