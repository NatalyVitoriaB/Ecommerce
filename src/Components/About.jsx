import React from "react";
import { Card, Container } from "react-bootstrap";

function About() {
  return (
    <Container>
      <Card className="p-3 mb-4">
        <Card.Body>
          <Card.Title>Sobre a Clínica Veterinária</Card.Title>
          <Card.Text>
            Somos uma clínica dedicada ao cuidado, saúde e bem-estar dos animais.
            Trabalhamos com amor, responsabilidade e profissionais qualificados
            para garantir que cada pet receba o melhor atendimento possível.
          </Card.Text>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default About;
