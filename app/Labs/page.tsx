import Link from "next/link";
// import store from "./store";
// import { Provider } from "react-redux";
// import HelloRedux from "./Lab4/ReduxExamples/HelloRedux/hello";
export default function Labs() {
  return (
    // <Provider store={store}>
    <div id="wd-labs">
      <h1>Labs</h1>
      {/* <HelloRedux /> */}
      <ul>
        <li>
          <Link href="/Labs/Lab1" id="wd-lab1-link">
            Lab 1: HTML Examples
          </Link>
        </li>
        <li>
          <Link href="/Labs/Lab2" id="wd-lab2-link">
            Lab 2: CSS Basics
          </Link>
        </li>
        <li>
          <Link href="/Labs/Lab3" id="wd-lab3-link">
            Lab 3: JavaScript Fundamentals
          </Link>
        </li>
        <li>
          <Link href="/" id="wd-kambaz-link">
            Kambaz
          </Link>
        </li>
        <li>
          <a href="https://github.com/jannunzi" id="wd-github-link">
            My GitHub Repository
          </a>
        </li>
      </ul>
    </div>
    // </Provider>
  );
}
