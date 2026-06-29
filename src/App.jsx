import React, { useState } from "react";
import StudentForm from "./Components/StudentForm";
import StudentList from "./Components/StudentList";

const App = () => {
  const [student, setStudent] = useState([]);
  const [search, setSearch] = useState("");

  return (
    <div>
      <StudentForm
        student={student}
        setStudent={setStudent}
        search={search}
        setSearch={setSearch}
      />
      <StudentList student={student} setStudent={setStudent} search={search} />
    </div>
  );
};

export default App;
