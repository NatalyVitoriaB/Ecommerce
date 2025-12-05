import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

function Footer() {
  return (
    <footer className="footer mt-4">
      <Container>
        <Row>
          <Col className="text-center mb-2">
            &copy; 2025 Clínica Veterinária Brandalise. Todos os direitos reservados.
          </Col>
        </Row>
        <Row>
          <Col className="text-center">
            <Button className="btn-custom me-2" href="https://www.instagram.com" target="_blank">Instagram</Button>
            <Button className="btn-custom me-2" href="https://www.facebook.com" target="_blank">Facebook</Button>
            <Button className="btn-custom" href="https://wa.me/5511999999999" target="_blank">WhatsApp</Button>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
