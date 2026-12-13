
import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";

function App() {
  const [students, setStudents] = useState([
    { name: "Jayasri", course: "Computer Science" },
    { name: "Subhiksha", course: "Data Science" }
  ]);

  function addStudent(student) {
    setStudents([...students, student]);
  }

  function deleteStudent(index) {
    const updatedStudents = students.filter(
      (_, i) => i !== index
    );

    setStudents(updatedStudents);
  }

  function showMessage() {
    alert("Welcome to Student Dashboard!");
  }

  return (
    <div>
      <Header />

      <h2>Student Details</h2>

      <Form addStudent={addStudent} />

      <div className="container">
        {students.map((student, index) => (
          <Card
            key={index}
            name={student.name}
            course={student.course}
            onDelete={() => deleteStudent(index)}
          />
        ))}
      </div>

      <Button
        text="Click Me"
        onClick={showMessage}
      />

      <Footer />
    </div>
  );
}

export default App;
