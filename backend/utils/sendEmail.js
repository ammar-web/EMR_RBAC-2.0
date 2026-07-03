const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendHospitalAdminMail = async (
  email,
  name,
  password
) => {
  const html = `
        <div style="font-family:Arial;padding:30px">

            <h2>Welcome to EMR Platform</h2>

            <p>Hello <b>${name}</b>,</p>

            <p>Your Hospital Admin account has been created.</p>

            <h3>Login Credentials</h3>

            <p><b>Email:</b> ${email}</p>

            <p><b>Temporary Password:</b> ${password}</p>

            <br>

            <a
            href="${process.env.FRONTEND_URL}/hospital-admin"
            style="
            padding:12px 25px;
            background:#2563eb;
            color:white;
            text-decoration:none;
            border-radius:8px;
            ">
            Login as Hospital Admin
            </a>

            <br><br>

            <p>
            After your first login you will be asked
            to change your password.
            </p>

        </div>
    `;

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "EMR Hospital Admin Account",
    html,
  });
};

module.exports = sendHospitalAdminMail;