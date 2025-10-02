import { Container } from "react-bootstrap";
import BackgroundColors from "./BackgroundColors";
import Block from "./Block";
import BootstrapGrids from "./BootstrapGrids";
import Dimensions from "./Dimensions";
import ForegroundColors from "./ForegroundColors";
import "./index.css";
import Positions from "./Positions";
import ScreenSizeLabel from "./ScreenSizeLabel";
export default function Lab2() {
  return (
    <Container fluid>
      <div id="wd-lab2">
        <h2>Lab 2 - Cascading Style Sheets</h2>
        <ScreenSizeLabel />
        <BootstrapGrids />
        <Block />
        <Positions />
        <Dimensions />
        <h3>Styling with the STYLE attribute</h3>
        <p style={{ backgroundColor: "blue", color: "white" }}>
          Style attribute allows configuring look and feel right on the element.
          Although it's very convenient it is considered bad practice and you
          should avoid using the style attribute
        </p>
        <ForegroundColors />
        <BackgroundColors />
      </div>
    </Container>
  );
}
