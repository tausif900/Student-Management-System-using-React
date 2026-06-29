import React from "react";

const StudentList = ({ student, setStudent, search }) => {
  if (student.length === 0) {
    return <p className="text-center fs-5">Add Students..</p>;
  }

  const deleteStudent = (id) => {
    setStudent(student.filter((s) => s.id != id));
  };

  const searchStudent = student.filter((s) => {
    return s.firstName.toLowerCase().includes(search.toLowerCase());
  });

  if (!searchStudent.length) {
    return <h3 className="text-center">No Student Found!</h3>
  }

  return (
    <div
      className=" m-5 bg-info-subtle text-info-emphasis shadow-lg bg-body-tertiary rounded-5 overflow-auto "
      style={{ maxHeight: "300px" }}
    >
      <table className="table mb-0">
        <thead>
          <tr className="sticky-top">
            <th scope="col" className="text-center text-info-emphasis">
              Id
            </th>
            <th scope="col" className="text-center text-info-emphasis">
              First Name
            </th>
            <th scope="col" className="text-center text-info-emphasis">
              Last Name
            </th>
            <th scope="col" className="text-center text-info-emphasis">
              Age
            </th>
            <th scope="col" className="text-center text-info-emphasis">
              Status
            </th>
            <th scope="col" className="text-center text-info-emphasis">
              Delete
            </th>
          </tr>
        </thead>
        <tbody>
          {searchStudent.map((s) => (
            <tr key={s.id}>
              <th scope="row" className="text-center text-info-emphasis">
                {s.id}
              </th>
              <td className="text-center">{s.firstName}</td>
              <td className="text-center">{s.lastName}</td>
              <td className="text-center">{s.age}</td>
              <td className="text-center">{s.status}</td>
              <td className="text-center">
                <button
                  onClick={() => deleteStudent(s.id)}
                  type="button"
                  className="btn btn-danger  border border-danger-subtle rounded  fs-6 shadow-sm"
                >
                  Delete Student
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
