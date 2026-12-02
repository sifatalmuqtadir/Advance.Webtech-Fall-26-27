import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHome() {
  return (
    <main>
      <h1>Welcome, {student.name}</h1>

      <div className="box">
        <p><b>Student ID:</b> {student.id}</p>
        <p><b>Completed courses:</b> {student.completed.join(", ")}</p>
      </div>

      <div className="box">
        <h2>Registration Rules</h2>
        <ol className="rules">
          <li><b>No duplicate:</b> you can not take the same course twice.</li>
          <li><b>Prerequisite:</b> you must have passed every prerequisite of the course.</li>
          <li><b>Seat limit:</b> a course can have maximum {MAX_SEATS} students.</li>
          <li><b>Credit limit:</b> total registered credits can not be more than {MAX_CREDITS}.</li>
        </ol>
      </div>

      <Link href="/registration/register" className="btn">Start Registration</Link>
    </main>
  );
}
