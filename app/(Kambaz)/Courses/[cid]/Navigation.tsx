import Link from "next/link";
import { useParams } from "next/navigation";
export default function CourseNavigation() {
  const { cid } = useParams();
  return (
    <div
      id="wd-courses-navigation"
      className="rounded-0 list-group d-none d-md-block"
    >
      <Link
        className="list-group-item active"
        href={`/Courses/${cid}/Home`}
        id="wd-course-home-link"
      >
        Home
      </Link>
      <Link
        className="list-group-item border-0 text-danger"
        href={`/Courses/${cid}/Modules`}
        id="wd-course-modules-link"
      >
        Modules
      </Link>
      <Link
        className="list-group-item border-0 text-danger"
        href={`/Courses/${cid}/Piazza`}
        id="wd-course-piazza-link"
      >
        Piazza
      </Link>
      <Link
        className="list-group-item border-0 text-danger"
        href={`/Courses/${cid}/Zoom`}
        id="wd-course-zoom-link"
      >
        Zoom
      </Link>
      <Link
        className="list-group-item border-0 text-danger"
        href={`/Courses/${cid}/Assignments`}
        id="wd-course-assignments-link"
      >
        Assignments
      </Link>
      <Link
        className="list-group-item border-0 text-danger"
        href={`/Courses/${cid}/Quizzes`}
        id="wd-course-quizzes-link"
      >
        Quizzes
      </Link>
      <Link
        className="list-group-item border-0 text-danger"
        href={`/Courses/${cid}/Grades`}
        id="wd-course-grades-link"
      >
        Grades
      </Link>
      <Link
        className="list-group-item border-0 text-danger"
        href={`/Courses/${cid}/People/Table`}
        id="wd-course-people-link"
      >
        People
      </Link>
      <Link
        className="list-group-item border-0 text-danger"
        href={`/Courses/${cid}/YouTube/Search`}
        id="wd-course-youtube-link"
      >
        YouTube
      </Link>
    </div>
  );
}
