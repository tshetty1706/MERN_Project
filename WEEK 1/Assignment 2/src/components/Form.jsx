import { useState } from "react";
import Button from "./Button";

const Form = ({ onSubmit }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({ name, email });
    setName("");
    setEmail("");
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="student-name">Student Name</label>
        <input
          id="student-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="student-email">Email</label>
        <input
          id="student-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </div>

      <Button label="Submit Student" type="submit" />
    </form>
  );
};

export default Form;
