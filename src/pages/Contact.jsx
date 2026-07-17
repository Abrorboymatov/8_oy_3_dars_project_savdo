import React, { useState } from "react";
import { TextField, Button, Snackbar, Alert } from "@mui/material";
import { LocationOn, Phone, Email, AccessTime } from "@mui/icons-material";
import { useTranslation } from "../hooks/useTranslation";

const Contact = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    }
  };

  const contactInfo = [
    {
      icon: <LocationOn className="text-cyan-500" />,
      title: t("address"),
      value: t("addressVal"),
    },
    {
      icon: <Phone className="text-cyan-500" />,
      title: t("phone"),
      value: "+998 50 002 03 64",
    },
    {
      icon: <Email className="text-cyan-500" />,
      title: t("email"),
      value: "abrorboymatov2005@gmail.com",
    },
    {
      icon: <AccessTime className="text-cyan-500" />,
      title: t("workingHours"),
      value: t("workingHoursVal"),
    },
  ];

  return (
    <main className="layout-container py-10">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
          {t("contactTitle")}
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto">
          {t("contactDesc")}
        </p>
        <div className="flex items-center justify-center gap-2 mt-4">
          <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-cyan-400 rounded" />
          <div className="w-2 h-2 bg-cyan-500 rounded-full" />
          <div className="h-0.5 w-12 bg-gradient-to-l from-transparent to-cyan-400 rounded" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-6">{t("contactInfoTitle")}</h2>
          <div className="space-y-4">
            {contactInfo.map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-cyan-50 rounded-full flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-700">{item.title}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Map placeholder */}
          <div className="mt-6 h-48 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl flex items-center justify-center border border-cyan-100">
            <div className="text-center text-cyan-400">
              <LocationOn sx={{ fontSize: 40 }} />
              <p className="text-sm font-medium mt-1">Toshkent shahar</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-6">{t("sendMessage")}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <TextField
              fullWidth
              label={t("nameLabel")}
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&:hover fieldset": { borderColor: "#06b6d4" },
                  "&.Mui-focused fieldset": { borderColor: "#06b6d4" },
                },
                "& .MuiInputLabel-root.Mui-focused": { color: "#06b6d4" },
              }}
            />
            <TextField
              fullWidth
              label={t("emailLabel")}
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&:hover fieldset": { borderColor: "#06b6d4" },
                  "&.Mui-focused fieldset": { borderColor: "#06b6d4" },
                },
                "& .MuiInputLabel-root.Mui-focused": { color: "#06b6d4" },
              }}
            />
            <TextField
              fullWidth
              label={t("messageLabel")}
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              multiline
              rows={5}
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&:hover fieldset": { borderColor: "#06b6d4" },
                  "&.Mui-focused fieldset": { borderColor: "#06b6d4" },
                },
                "& .MuiInputLabel-root.Mui-focused": { color: "#06b6d4" },
              }}
            />
            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              sx={{
                background: "linear-gradient(135deg, #06b6d4, #3b82f6)",
                borderRadius: 2,
                fontWeight: 700,
                textTransform: "none",
                fontSize: 16,
                py: 1.8,
                "&:hover": {
                  background: "linear-gradient(135deg, #0891b2, #2563eb)",
                  transform: "translateY(-1px)",
                  boxShadow: "0 8px 20px rgba(6,182,212,0.3)",
                },
                transition: "all 0.2s",
              }}
            >
              {t("sendButton")}
            </Button>
          </form>
        </div>
      </div>

      {/* Success Snackbar */}
      <Snackbar
        open={submitted}
        autoHideDuration={4000}
        onClose={() => setSubmitted(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          onClose={() => setSubmitted(false)}
          sx={{ borderRadius: 2, fontWeight: 600 }}
        >
          {t("successMsg")}
        </Alert>
      </Snackbar>
    </main>
  );
};

export default Contact;
