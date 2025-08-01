import { useState } from "react";
import "./style.css";

function getErrors(data: {
  firstName: string;
  lastName: string;
  email: string;
}) {
  const errors: {
    firstName?: string;
    lastName?: string;
    email?: string;
  } = {};
  if (!data.firstName.trim()) {
    errors.firstName = "First name is required";
  }
  if (!data.lastName.trim()) {
    errors.lastName = "Last name is required";
  }
  if (!data.email.includes("@") || !data.email.trim()) {
    errors.email = "Invalid email format";
  }
  return errors;
}

function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errors = getErrors(formData);
    console.log(errors);
    if (Object.keys(errors).length === 0) {
      alert("Form submitted successfully!");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
      });
    }
  }

  const errors = getErrors(formData);

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>First Name</label>
        <input
          type="text"
          name="firstName"
          placeholder="Enter first name"
          value={formData.firstName}
          onChange={handleChange}
        />
        {errors.firstName && <span className="error">{errors.firstName}</span>}
      </div>

      <div className="form-group">
        <label>Last Name</label>
        <input
          type="text"
          name="lastName"
          placeholder="Enter last name"
          value={formData.lastName}
          onChange={handleChange}
        />
        {errors.lastName && <span className="error">{errors.lastName}</span>}
      </div>

      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}

export default function Ex02() {
  return (
    <div className="container">
      <h2>Contact Us</h2>
      <ContactForm />
    </div>
  );
}
