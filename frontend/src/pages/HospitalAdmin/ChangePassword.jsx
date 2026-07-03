import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "../../styles/form.css";

function ChangePassword() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    password: "",
    confirmPassword: "",
  });

  const change = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    if (
      data.password !==
      data.confirmPassword
    ) {
      alert("Passwords do not match");
      return;
    }

    try {
      await API.put(
        "/auth/change-password",
        {
          password: data.password,
        }
      );

      alert(
        "Password Changed Successfully"
      );

      localStorage.clear();

      navigate("/hospital-admin");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to Change Password"
      );
    }
  };

  return (
    <div className="page-container">
      <form
        className="form-card"
        onSubmit={submit}
      >
        <h1>Change Password</h1>

        <input
          type="password"
          name="password"
          placeholder="New Password"
          onChange={change}
          required
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm New Password"
          onChange={change}
          required
        />

        <button type="submit">
          Change Password
        </button>
      </form>
    </div>
  );
}

export default ChangePassword;