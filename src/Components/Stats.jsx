import React from "react";
import { Card, Row, Col } from "react-bootstrap";

function Stats() {
  return (
    <div className="mb-4 stats">
      <h2 className="mb-3 text-center">Resultados da Clínica</h2>
      <Row>
        <Col md={4} className="mb-3">
          <Card className="p-3">
            <h3>500+</h3>
            <p>Pets atendidos</p>
          </Card>
        </Col>
        <Col md={4} className="mb-3">
          <Card className="p-3">
            <h3>200+</h3>
            <p>Clientes satisfeitos</p>
          </Card>
        </Col>
        <Col md={4} className="mb-3">
          <Card className="p-3">
            <h3>20+</h3>
            <p>Profissionais qualificados</p>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default Stats;
