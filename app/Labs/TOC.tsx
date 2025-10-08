import Link from "next/link";
import { Nav, NavItem, NavLink } from "react-bootstrap";
export default function TOC() {
  return (
    <ul>
      <li>
        <Link href="/Labs/Lab1" id="wd-lab1-link">
          Lab 1
        </Link>
      </li>
      <li>
        <Link href="/Labs/Lab2" id="wd-lab2-link">
          Lab 2
        </Link>
      </li>
      <li>
        <Link href="/Labs/Lab3" id="wd-lab3-link">
          Lab 3
        </Link>
      </li>
      {/* <li>
        <Link as={Link} href="/Labs/Lab4" id="wd-lab4-link">
          Lab 4
        </Link>
      </li> */}{" "}
      {/* <li>
      </li> */}
      <li>
        <Link href="/" id="wd-kambaz-link">
          Kambaz
        </Link>
      </li>
    </ul>
  );
}
