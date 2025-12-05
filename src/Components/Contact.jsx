import React from "react";
import { Card, Container, Button } from "react-bootstrap";

function Contact() {
  return (
    <Container className="mb-4 contact">
      <Card className="p-3">
        <Card.Body>
          <Card.Title>Contato</Card.Title>
          <Card.Text>
            Entre em contato com a Clínica Veterinária Brandalise pelo e-mail:{" "}
            <a href="mailto:contato@brandalisevet@gmail.com">contato@brandalisevet@gmail.com</a>
          </Card.Text>
          <Button className="btn-custom">Enviar Mensagem</Button>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Contact;
