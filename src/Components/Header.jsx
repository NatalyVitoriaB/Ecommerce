import React from "react";
import { Container } from "react-bootstrap";

function Header() {
  return (
    <header className="header py-4">
      <Container className="text-center">
        <h1>Clínica Veterinária Brandalise</h1>
        <p>Cuidando do seu pet com amor e responsabilidade</p>
      </Container>
    </header>
  );
}

export default Header;
