const nodemailer = require("nodemailer");

// Create transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify credentials on startup — server still starts even if wrong
transporter.verify((error) => {
  if (error) {
    console.warn("⚠️  Email service not configured:", error.message);
    console.warn("⚠️  Check EMAIL_USER and EMAIL_PASS in .env — emails will be skipped");
  } else {
    console.log("✅ Email service ready —", process.env.EMAIL_USER);
  }
});

// Helper: check if email is configured before sending
const isEmailConfigured = () =>
  !!(process.env.EMAIL_USER && process.env.EMAIL_PASS);

// ===================== WELCOME EMAIL =====================
exports.sendWelcomeEmail = async (studentEmail, studentName) => {
  if (!isEmailConfigured()) return;

  const mailOptions = {
    from: `"Placement Cell" <${process.env.EMAIL_USER}>`,
    to: studentEmail,
    subject: "🎉 Welcome to Student Placement Portal!",
    html: `
      <!DOCTYPE html>
      <html>
        <body style="margin:0;padding:0;background-color:#f4f6f9;font-family:Arial,sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f9;padding:30px 0;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 15px rgba(0,0,0,0.1);">
                  <tr>
                    <td style="background:linear-gradient(135deg,#1a73e8,#0d47a1);padding:40px 30px;text-align:center;">
                      <h1 style="color:#ffffff;margin:0;font-size:28px;letter-spacing:1px;">🎓 Placement Portal</h1>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:40px 30px;">
                      <h2 style="color:#1a73e8;margin:0 0 16px;">Welcome, ${studentName}! 👋</h2>
                      <p style="color:#444;font-size:15px;line-height:1.7;margin:0 0 16px;">
                        Your account has been successfully created on the <strong>Student Placement Tracker</strong>.
                        We're excited to have you on board!
                      </p>
                      <div style="background:#e8f0fe;border-left:4px solid #1a73e8;border-radius:6px;padding:16px 20px;margin:24px 0;">
                        <p style="margin:0;color:#1a73e8;font-weight:bold;font-size:14px;">✅ Account Created Successfully</p>
                        <p style="margin:6px 0 0;color:#555;font-size:13px;">You can now log in and explore job opportunities.</p>
                      </div>
                      <p style="color:#444;font-size:15px;line-height:1.7;">With your account you can:</p>
                      <ul style="color:#555;font-size:14px;line-height:2;">
                        <li>🔍 Browse jobs matching your CGPA & department</li>
                        <li>📝 Apply for placement opportunities</li>
                        <li>📊 Track your application status in real-time</li>
                        <li>👤 Manage your profile & skills</li>
                      </ul>
                      <p style="color:#444;font-size:15px;margin-top:24px;">Best of luck with your placements! 🚀</p>
                    </td>
                  </tr>
                  <tr>
                    <td style="background:#f4f6f9;padding:20px 30px;text-align:center;border-top:1px solid #e0e0e0;">
                      <p style="color:#999;font-size:12px;margin:0;">
                        This is an automated message from Placement Cell.<br/>
                        Please do not reply to this email.
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Welcome email sent to ${studentEmail}`);
  } catch (err) {
    console.error("❌ Welcome email failed:", err.message);
  }
};

// ===================== APPLICATION SUBMITTED EMAIL =====================
exports.sendApplicationEmail = async (studentEmail, studentName, jobTitle, company) => {
  if (!isEmailConfigured()) return;

  const mailOptions = {
    from: `"Placement Cell" <${process.env.EMAIL_USER}>`,
    to: studentEmail,
    subject: `📩 Application Submitted – ${jobTitle} at ${company}`,
    html: `
      <!DOCTYPE html>
      <html>
        <body style="margin:0;padding:0;background-color:#f4f6f9;font-family:Arial,sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f9;padding:30px 0;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 15px rgba(0,0,0,0.1);">
                  <tr>
                    <td style="background:linear-gradient(135deg,#1a73e8,#0d47a1);padding:40px 30px;text-align:center;">
                      <h1 style="color:#ffffff;margin:0;font-size:28px;">🎓 Placement Portal</h1>
                      
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:40px 30px;">
                      <h2 style="color:#1a73e8;margin:0 0 8px;">Application Submitted! 📩</h2>
                      <p style="color:#444;font-size:15px;line-height:1.7;margin:0 0 24px;">
                        Hi <strong>${studentName}</strong>, your application has been received successfully.
                      </p>
                      <div style="background:#f8f9ff;border:1px solid #c5cae9;border-radius:10px;padding:20px 24px;margin-bottom:24px;">
                        <p style="margin:0 0 8px;font-size:13px;color:#888;text-transform:uppercase;letter-spacing:1px;">Job Details</p>
                        <h3 style="margin:0 0 4px;color:#1a237e;font-size:20px;">${jobTitle}</h3>
                        <p style="margin:0;color:#555;font-size:15px;">🏢 ${company}</p>
                      </div>
                      <div style="background:#e8f5e9;border-left:4px solid #43a047;border-radius:6px;padding:14px 18px;margin-bottom:24px;">
                        <p style="margin:0;color:#2e7d32;font-weight:bold;font-size:14px;">✅ Status: Applied</p>
                        <p style="margin:6px 0 0;color:#555;font-size:13px;">Admin will review your application shortly.</p>
                      </div>
                      <p style="color:#555;font-size:14px;">You can track your application status anytime by logging into the portal.</p>
                    </td>
                  </tr>
                  <tr>
                    <td style="background:#f4f6f9;padding:20px 30px;text-align:center;border-top:1px solid #e0e0e0;">
                      <p style="color:#999;font-size:12px;margin:0;">
                        This is an automated message from Placement Cell.<br/>
                        Please do not reply to this email.
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Application email sent to ${studentEmail}`);
  } catch (err) {
    console.error("❌ Application email failed:", err.message);
  }
};

// ===================== STATUS UPDATE EMAIL =====================
exports.sendStatusUpdateEmail = async (studentEmail, studentName, jobTitle, company, status) => {
  if (!isEmailConfigured()) return;

  const isSelected = status === "selected";

  const statusConfig = {
    selected: {
      emoji: "🎉",
      bgColor: "#e8f5e9", borderColor: "#43a047", textColor: "#2e7d32",
      label: "Congratulations! You're Selected!",
      statusText: "✅ Selected",
      message: `We are thrilled to inform you that you have been <strong>selected</strong> for <strong>${jobTitle}</strong> at <strong>${company}</strong>. The placement team will contact you shortly.`,
      tip: `<div style="background:#fff8e1;border-radius:8px;padding:16px 20px;margin-top:20px;border:1px solid #ffe082;">
              <p style="margin:0;color:#f57f17;font-size:14px;">📞 <strong>Next Steps:</strong> HR will reach out on your registered email/phone. Keep an eye on your inbox!</p>
            </div>`
    },
    rejected: {
      emoji: "📋",
      bgColor: "#ffebee", borderColor: "#e53935", textColor: "#c62828",
      label: "Application Update",
      statusText: "❌ Not Selected",
      message: `Thank you for applying for <strong>${jobTitle}</strong> at <strong>${company}</strong>. After careful consideration, your application was not shortlisted this time. Don't be discouraged — keep applying!`,
      tip: `<div style="background:#e3f2fd;border-radius:8px;padding:16px 20px;margin-top:20px;border:1px solid #90caf9;">
              <p style="margin:0;color:#1565c0;font-size:14px;">💡 <strong>Tip:</strong> More opportunities are available on the portal. Keep improving your skills!</p>
            </div>`
    },
  };

  const config = statusConfig[status] || statusConfig.rejected;

  const mailOptions = {
    from: `"Placement Cell" <${process.env.EMAIL_USER}>`,
    to: studentEmail,
    subject: `${config.emoji} Application Update – ${jobTitle} at ${company}`,
    html: `
      <!DOCTYPE html>
      <html>
        <body style="margin:0;padding:0;background-color:#f4f6f9;font-family:Arial,sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f9;padding:30px 0;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 15px rgba(0,0,0,0.1);">
                  <tr>
                    <td style="background:linear-gradient(135deg,#1a73e8,#0d47a1);padding:40px 30px;text-align:center;">
                      <h1 style="color:#ffffff;margin:0;font-size:28px;">🎓 Placement Portal</h1>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:40px 30px;">
                      <h2 style="color:#1a73e8;margin:0 0 8px;">${config.emoji} ${config.label}</h2>
                      <p style="color:#444;font-size:15px;line-height:1.7;margin:0 0 24px;">
                        Hi <strong>${studentName}</strong>, here's an update on your application.
                      </p>
                      <div style="background:#f8f9ff;border:1px solid #c5cae9;border-radius:10px;padding:20px 24px;margin-bottom:24px;">
                        <p style="margin:0 0 8px;font-size:13px;color:#888;text-transform:uppercase;letter-spacing:1px;">Job Details</p>
                        <h3 style="margin:0 0 4px;color:#1a237e;font-size:20px;">${jobTitle}</h3>
                        <p style="margin:0;color:#555;font-size:15px;">🏢 ${company}</p>
                      </div>
                      <div style="background:${config.bgColor};border-left:4px solid ${config.borderColor};border-radius:6px;padding:14px 18px;margin-bottom:24px;">
                        <p style="margin:0;color:${config.textColor};font-weight:bold;font-size:14px;">${config.statusText}</p>
                      </div>
                      <p style="color:#444;font-size:15px;line-height:1.7;">${config.message}</p>
                      ${config.tip}
                    </td>
                  </tr>
                  <tr>
                    <td style="background:#f4f6f9;padding:20px 30px;text-align:center;border-top:1px solid #e0e0e0;">
                      <p style="color:#999;font-size:12px;margin:0;">
                        This is an automated message from Placement Cell.<br/>
                        Please do not reply to this email.
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Status update email sent to ${studentEmail}`);
  } catch (err) {
    console.error("❌ Status update email failed:", err.message);
  }
};

// ===================== FORGOT PASSWORD EMAIL =====================
exports.sendPasswordResetEmail = async (studentEmail, studentName, resetLink) => {
  if (!isEmailConfigured()) return;

  const mailOptions = {
    from: `"Placement Cell" <${process.env.EMAIL_USER}>`,
    to: studentEmail,
    subject: "🔐 Password Reset Request – Placement Portal",
    html: `
      <!DOCTYPE html>
      <html>
        <body style="margin:0;padding:0;background-color:#f4f6f9;font-family:Arial,sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f9;padding:30px 0;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 15px rgba(0,0,0,0.1);">
                  <tr>
                    <td style="background:linear-gradient(135deg,#1a73e8,#0d47a1);padding:40px 30px;text-align:center;">
                      <h1 style="color:#ffffff;margin:0;font-size:28px;">🎓 Placement Portal</h1>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:40px 30px;">
                      <h2 style="color:#1a73e8;margin:0 0 16px;">Password Reset Request 🔐</h2>
                      <p style="color:#444;font-size:15px;line-height:1.7;margin:0 0 16px;">
                        Hi <strong>${studentName}</strong>,<br/>
                        We received a request to reset the password for your account.
                      </p>
                      <div style="text-align:center;margin:32px 0;">
                        <a href="${resetLink}"
                           style="background:linear-gradient(135deg,#1a73e8,#0d47a1);color:#ffffff;text-decoration:none;padding:16px 36px;border-radius:8px;font-size:16px;font-weight:bold;display:inline-block;">
                          Reset My Password
                        </a>
                      </div>
                      <div style="background:#fff8e1;border-left:4px solid #f9a825;border-radius:6px;padding:14px 18px;margin-bottom:24px;">
                        <p style="margin:0;color:#f57f17;font-weight:bold;font-size:14px;">⚠️ This link expires in 1 hour</p>
                        <p style="margin:6px 0 0;color:#555;font-size:13px;">If you didn't request this, ignore this email. Your password won't change.</p>
                      </div>
                      <p style="color:#888;font-size:13px;word-break:break-all;">
                        Or copy: <a href="${resetLink}" style="color:#1a73e8;">${resetLink}</a>
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td style="background:#f4f6f9;padding:20px 30px;text-align:center;border-top:1px solid #e0e0e0;">
                      <p style="color:#999;font-size:12px;margin:0;">
                        Automated message from Placement Cell.
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Password reset email sent to ${studentEmail}`);
  } catch (err) {
    console.error("❌ Password reset email failed:", err.message);
  }
};