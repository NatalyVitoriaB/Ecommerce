import React from "react";
import { Card, Row, Col } from "react-bootstrap";

const services = [
  { title: "Consultas Veterinárias", desc: "Atendimento clínico completo para cães e gatos." },
  { title: "Vacinação", desc: "Aplicação de vacinas essenciais para manter seu pet protegido." },
  { title: "Banho e Tosa", desc: "Serviço de higiene e cuidados estéticos com total segurança." },
  { title: "Exames e Diagnósticos", desc: "Exames laboratoriais e avaliações detalhadas." },
  { title: "Cirurgias", desc: "Procedimentos realizados por profissionais qualificados." },
];

function Services() {
  return (
    <div className="mb-4 services">
      <h2 className="mb-3">Serviços da Clínica</h2>
      <Row>
        {services.map((s, i) => (
          <Col md={4} className="mb-3" key={i}>
            <Card>
              <Card.Body>
                <Card.Title>{s.title}</Card.Title>
                <Card.Text>{s.desc}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default Services;
