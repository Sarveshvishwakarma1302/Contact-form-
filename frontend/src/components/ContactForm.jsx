import { useState, useEffect } from "react";

function ContactForm({ onSuccess }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({ name: "", email: "", phone: "" });
  const [isValid, setIsValid] = useState(false);

  const validate = () => {
    let tempErrors = { name: "", email: "", phone: "" };
    let valid = true;

    if (!form.name.trim()) {
      tempErrors.name = "Name is required";
      valid = false;
    } else if (!/^[a-zA-Z\s]+$/.test(form.name)) {
      tempErrors.name = "Name should contain only letters";
      valid = false;
    } else if (form.name.trim().length < 4) {
      tempErrors.name = "Name must be at least 4 characters";
      valid = false;
    }

    if (!form.email.trim()) {
      tempErrors.email = "Email is required";
      valid = false;
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(form.email)) {
      tempErrors.email = "Email is invalid";
      valid = false;
    }

    if (!form.phone.trim()) {
      tempErrors.phone = "Phone is required";
      valid = false;
    } else if (!/^\d{10}$/.test(form.phone)) {
      tempErrors.phone = "Phone must be exactly 10 digits";
      valid = false;
    }

    setErrors(tempErrors);
    return valid;
  };

  useEffect(() => {
    setIsValid(validate());
  }, [form]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await fetch("http://localhost:5000/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to save contact");

      setForm({ name: "", email: "", phone: "", message: "" });
      setErrors({ name: "", email: "", phone: "" });
      alert("Contact saved successfully");
      if (onSuccess) onSuccess();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">Contact Us</h2>
      <form onSubmit={submitHandler}>
        <div className="form-group">
          <label>Name *</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={form.name}
            onChange={e => {
              const value = e.target.value;
              if (/^[a-zA-Z\s]*$/.test(value)) {
                setForm({ ...form, name: value });
              }
            }}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
        <div className="form-group">
          <label>Phone *</label>
          <input
            type="text"
            placeholder="Enter your phone number"
            value={form.phone}
            onChange={e => {
              const value = e.target.value;
              if (/^\d*$/.test(value) && value.length <= 10) {
                setForm({ ...form, phone: value });
              }
            }}
          />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea
            placeholder="Write your message"
            value={form.message}
            onChange={e => setForm({ ...form, message: e.target.value })}
          />
        </div>

        <button
          type="submit"
          className={`btn btn-primary`}
          disabled={!isValid}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
