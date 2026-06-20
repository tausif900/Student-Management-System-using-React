import React, { useState } from "react";
import StudentForm from "./Components/StudentForm";
import StudentList from "./Components/StudentList";

const App = () => {
  const [student, setStudent] = useState([]);

  return (
    <div>
      <StudentForm student={student} setStudent={setStudent} />
      <StudentList student={student} setStudent={setStudent}/>
    </div>
  );
};

export default App;
