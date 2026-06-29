import React, { useState } from "react";
import styles from "./StudentForm.module.css";

const StudentForm = ({ student, setStudent, search, setSearch }) => {
  const [id, setId] = useState(1);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [status, setStatus] = useState("");

  const addStudent = (e) => {
    e.preventDefault();
    if (firstName == "" || lastName == "" || age == "" || status == "") {
      alert("fill all the details");
    } else {
      const newStudent = {
        id: id,
        firstName,
        lastName,
        age,
        status,
      };
      setId(id + 1);
      setStudent([...student, newStudent]);
      setFirstName("");
      setLastName("");
      setAge("");
      setStatus("");
      setSearch("");
    }
  };
  return (
    <>
      <div className="m-5 bg-info-subtle text-info-emphasis border border-info-subtle shadow-lg p-3 mb-5 bg-body-tertiary rounded-5">
        <h2>Student form</h2>
        <form action="" onSubmit={addStudent}>
          <div className="mb-3 p-1">
            <div className="row">
              <div className="col">
                <input
                  type="text"
                  className="form-control"
                  placeholder="First name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
              <div className="col">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            </div>
          </div>
          <div className="mb-3 p-1">
            <div className="row">
              <div className="col">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </div>
              <div className="col">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter Status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                />
              </div>
            </div>
          </div>
          <div className="mb-3 p-1">
            <button
              type="submit"
              className="btn btn-info  border border-info-subtle rounded  fs-6 shadow"
            >
              Add Student
            </button>
          </div>
        </form>
        <div className="input-group mb-3">
          <span
            className="input-group-text bg-info"
            id="inputGroup-sizing-default"
          >
            Search Students
          </span>
          <input
            type="text"
            className="form-control  shadow-none"
            aria-label="Sizing example input"
            aria-describedby="inputGroup-sizing-default"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
    </>
  );
};

export default StudentForm;
