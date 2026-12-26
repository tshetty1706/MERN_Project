import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";

const navLinks = [
  { label: "Students", href: "#students" },
  { label: "Counter", href: "#counter" },
  { label: "Form", href: "#form" },
];

const students = [
  {
    id: 1,
    name: "Aarav Sharma",
    course: "B.Tech Information Technology",
    description: "Interested in frontend development and user-friendly interfaces.",
  },
  {
    id: 2,
    name: "Meera Nair",
    course: "B.Sc Computer Science",
    description: "Learning JavaScript and building small full stack applications.",
  },
  {
    id: 3,
    name: "Rohan Das",
    course: "BCA",
    description: "Enjoys React, problem-solving, and responsive web design.",
  },
];

const App = () => {
  const [count, setCount] = useState(0);
  const [submittedStudent, setSubmittedStudent] = useState(null);

  return (
    <div className="app" id="top">
      <Header websiteName="Student Profile Showcase" navLinks={navLinks} />

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="container">
            <p className="eyebrow">React Components Practice</p>
            <h1 id="hero-title">Student Profile Showcase</h1>
            <p>
              A simple React website demonstrating reusable components, props,
              state, events, and dynamic rendering.
            </p>
          </div>
        </section>

        <section className="section" id="students" aria-labelledby="students-title">
          <div className="container">
            <h2 id="students-title">Student Profiles</h2>
            <p className="section-description">
              The same Card component is reused for every student in the array.
            </p>
            <div className="card-grid">
              {students.map((student) => (
                <Card
                  key={student.id}
                  name={student.name}
                  course={student.course}
                  description={student.description}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section counter-section" id="counter" aria-labelledby="counter-title">
          <div className="container">
            <h2 id="counter-title">Button and State Practice</h2>
            <p>Click the reusable button to update the counter.</p>
            <p className="counter-value" aria-live="polite">{count}</p>
            <Button label="Increase Count" onClick={() => setCount(count + 1)} />
          </div>
        </section>

        <section className="section" id="form" aria-labelledby="form-title">
          <div className="container form-layout">
            <div>
              <h2 id="form-title">Add Student Details</h2>
              <p>Enter a name and email. The form uses controlled React state.</p>
            </div>
            <Form onSubmit={setSubmittedStudent} />
          </div>

          {submittedStudent && (
            <div className="container">
              <aside className="submitted-info" aria-live="polite">
                <h3>Submitted Student</h3>
                <p><strong>Name:</strong> {submittedStudent.name}</p>
                <p><strong>Email:</strong> {submittedStudent.email}</p>
              </aside>
            </div>
          )}
        </section>
      </main>

      <Footer text="© 2026 Student Profile Showcase. Built with React." />
    </div>
  );
};

export default App;
