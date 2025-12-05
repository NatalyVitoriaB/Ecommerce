// Produtos.js
import React from "react";
import { Card, Button } from "react-bootstrap";

function Produtos() {
  const lista = [
    { nome: "Shampoo Pet", preco: "R$ 29,90", img: "https://via.placeholder.com/150" },
    { nome: "Coleira Personalizada", preco: "R$ 39,90", img: "https://via.placeholder.com/150" },
    { nome: "Ração Premium", preco: "R$ 89,90", img: "https://via.placeholder.com/150" },
    { nome: "Brinquedo Interativo", preco: "R$ 24,90", img: "https://via.placeholder.com/150" }
  ];

  return (
    <div className="row g-4">
      {lista.map((item, index) => (
        <div className="col-12 col-md-3" key={index}>
          <Card className="h-100 shadow-sm">
            <Card.Img variant="top" src={item.img} />
            <Card.Body>
              <Card.Title>{item.nome}</Card.Title>
              <Card.Text>{item.preco}</Card.Text>
              <Button variant="dark" className="w-100">Comprar</Button>
            </Card.Body>
          </Card>
        </div>
      ))}
    </div>
  );
}

export default Produtos;


// Alteração no App.js
// Adicione:
// import Produtos from "./Components/Produtos";
// E dentro do retorno:
// {pagina === "produtos" && <Produtos />}
