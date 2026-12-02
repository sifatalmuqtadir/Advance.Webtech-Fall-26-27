import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

// page waits for params before showing (cacheComponents is on in next.config)
export const instant = false;

export default async function CourseDetailPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;

  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <main>
      <h1>{course.code} - {course.name}</h1>

      <div className="box">
        <p><b>Course Code:</b> {course.code}</p>
        <p><b>Course Name:</b> {course.name}</p>
        <p><b>Credits:</b> {course.credits}</p>
        <p><b>Prerequisite:</b> {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</p>
        <p><b>Seats:</b> {course.enrolled} / {MAX_SEATS}</p>
        <p>
          <b>Seat Status:</b>{" "}
          {course.enrolled >= MAX_SEATS ? (
            <span className="full">FULL</span>
          ) : (
            <span className="seats-left">{MAX_SEATS - course.enrolled} seats left</span>
          )}
        </p>
      </div>

      <div className="box">
        <h2>Eligibility for {student.name}</h2>
        {missing ? (
          <p className="not-eligible">Not eligible: missing {missing}</p>
        ) : (
          <p className="eligible">Eligible</p>
        )}
      </div>

      <Link href="/registration/courses" className="btn">Back to Courses</Link>
    </main>
  );
}
