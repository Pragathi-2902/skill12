
import React from "react";
import StudentList from "./components/StudentList";
import AddStudent from "./components/AddStudent";

function App() {
  return (
    <div>
      <h2>Student Management System</h2>
      <AddStudent />
      <StudentList />
    </div>
  );
}

export default App;
