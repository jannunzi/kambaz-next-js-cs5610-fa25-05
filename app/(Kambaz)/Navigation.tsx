import Link from "next/link";
import { ListGroup, ListGroupItem } from "react-bootstrap";
import { AiOutlineDashboard } from "react-icons/ai";
import {
  FaBook,
  FaCalendarAlt,
  FaInbox,
  FaRegUserCircle,
} from "react-icons/fa";
import { VscBeaker } from "react-icons/vsc";
export default function KambazNavigation() {
  return (
    <ListGroup
      style={{ width: "120px" }}
      id="wd-kambaz-navigation"
      className="d-none d-md-block rounded-0 position-fixed bottom-0 top-0 bg-black"
    >
      <ListGroupItem
        as={Link}
        className="border-0 bg-black text-danger text-center"
        href="https://www.northeastern.edu/"
        id="wd-neu-link"
        target="_blank"
      >
        Northeastern
      </ListGroupItem>
      <ListGroupItem
        as={Link}
        className="border-0 bg-white text-danger text-center"
        href="/Account"
        id="wd-account-link"
      >
        <FaRegUserCircle className="fs-1" />
        <br />
        Account
      </ListGroupItem>
      <ListGroupItem
        as={Link}
        className="border-0 bg-black text-danger text-center"
        href="/Dashboard"
        id="wd-dashboard-link"
      >
        <AiOutlineDashboard className="fs-1" />
        <br />
        Dashboard
      </ListGroupItem>
      <ListGroupItem
        as={Link}
        className="border-0 bg-black text-danger text-center"
        href="/Courses"
        id="wd-course-link"
      >
        <FaBook className="fs-1" />
        <br />
        Courses
      </ListGroupItem>
      <ListGroupItem
        as={Link}
        className="border-0 bg-black text-danger text-center"
        href="/Calendar"
        id="wd-calendar-link"
      >
        <FaCalendarAlt className="fs-1" />
        <br />
        Calendar
      </ListGroupItem>
      <ListGroupItem
        as={Link}
        className="border-0 bg-black text-danger text-center"
        href="/Inbox"
        id="wd-inbox-link"
      >
        <FaInbox className="fs-1" />
        <br />
        Inbox
      </ListGroupItem>
      <ListGroupItem
        as={Link}
        className="border-0 bg-black text-danger text-center"
        href="/Labs"
        id="wd-labs-link"
      >
        <VscBeaker className="fs-1" />
        <br />
        Labs
      </ListGroupItem>
    </ListGroup>
  );
}
