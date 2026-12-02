import Link from "next/link";
import "./registration.css";

export default function RegistrationLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="reg-wrapper">
      <nav className="reg-nav">
        <span className="reg-logo">AIUB Course Registration</span>
        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Courses</Link>
        <Link href="/registration/courses/CSC-2106">Course Detail</Link>
        <Link href="/registration/register">Register</Link>
      </nav>
      <div className="reg-content">{children}</div>
    </div>
  );
}
