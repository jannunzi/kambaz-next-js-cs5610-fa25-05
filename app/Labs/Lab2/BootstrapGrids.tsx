import React from "react";
import { Row, Col } from "react-bootstrap";

export default function BootstrapGrids() {
  return (
    <div>
      <h2>Bootstrap</h2>
      <div id="wd-bs-grid-system">
        <h2>Grid system</h2>

        <div id="wd-bs-responsive-grids">
          <h2>Responsive grid system</h2>
          <Row>
            <Col xs="12" md="6" xl="3" className="bg-warning">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe
                provident autem enim tempora, omnis sint harum sapiente vero
                beatae incidunt qui expedita dolore nemo at assumenda natus
                quasi velit numquam?
              </p>
            </Col>
            <Col xs="12" md="6" xl="3" className="bg-primary text-white">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe
                provident autem enim tempora, omnis sint harum sapiente vero
                beatae incidunt qui expedita dolore nemo at assumenda natus
                quasi velit numquam?
              </p>
            </Col>
            <Col xs="12" md="6" xl="3" className="bg-danger text-white">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe
                provident autem enim tempora, omnis sint harum sapiente vero
                beatae incidunt qui expedita dolore nemo at assumenda natus
                quasi velit numquam?
              </p>
            </Col>
            <Col xs="12" md="6" xl="3" className="bg-success text-white">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe
                provident autem enim tempora, omnis sint harum sapiente vero
                beatae incidunt qui expedita dolore nemo at assumenda natus
                quasi velit numquam?
              </p>
            </Col>
          </Row>
        </div>
        <br />

        <Row>
          <Col className="bg-danger text-white">
            <h3>Left half</h3>
          </Col>
          <Col className="bg-primary text-white">
            <h3>Right half</h3>
          </Col>
        </Row>
        <br />
        <Row>
          <Col xs="4" className="bg-warning">
            <h3>One thirds</h3>
          </Col>
          <Col xs="8" className="bg-success text-white">
            <h3>Two thirds</h3>
          </Col>
        </Row>
        <br />
        <Row>
          <Col xs="2" className="bg-dark text-white">
            <h3>Sidebar</h3>
          </Col>
          <Col xs="8">
            <h3>Main content</h3>
          </Col>
          <Col xs="2" className="bg-info">
            <h3>Sidebar</h3>
          </Col>
        </Row>
      </div>
    </div>
  );
}
