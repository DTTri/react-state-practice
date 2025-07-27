import "./style.css";

function ContactForm() {
  return (
    <form className="contact-form">
      <div className="form-group">
        <label>First Name</label>
        <input type="text" name="firstName" placeholder="Enter first name" />
      </div>

      <div className="form-group">
        <label>Last Name</label>
        <input type="text" name="lastName" placeholder="Enter last name" />
      </div>

      <div className="form-group">
        <label>Email</label>
        <input type="email" name="email" placeholder="Enter email" />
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
