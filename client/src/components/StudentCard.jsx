import React from "react";
export default function StudentCard({ student }) {
  return <div>{student?.name || "Student"}</div>;
}
