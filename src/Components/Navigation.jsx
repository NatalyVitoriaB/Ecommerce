import React from "react";
import { Navbar, Container, Nav, Button } from "react-bootstrap";

function Navigation({ mudarPagina }) {
  return (
    <Navbar expand="lg" className="navbar-custom mb-4">
      <Container className="d-flex justify-content-center">
        <Nav className="d-flex justify-content-center gap-3 flex-wrap">

          <Button 
            className="btn-custom" 
            variant="none" 
            onClick={() => mudarPagina("home")}
          >
            Home
          </Button>

          <Button 
            className="btn-custom" 
            variant="none" 
            onClick={() => mudarPagina("sobre")}
          >
            Sobre
          </Button>

          <Button 
            className="btn-custom" 
            variant="none" 
            onClick={() => mudarPagina("servicos")}
          >
            Serviços
          </Button>

          <Button 
            className="btn-custom" 
            variant="none" 
            onClick={() => mudarPagina("resultados")}
          >
            Resultados
          </Button>

          <Button 
            className="btn-custom" 
            variant="none" 
            onClick={() => mudarPagina("contato")}
          >
            Contato
          </Button>

        </Nav>
      </Container>
    </Navbar>
  );
}

export default Navigation;
