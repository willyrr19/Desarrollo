import React from 'react';
import { Container, Card, Row, Col } from 'react-bootstrap';

export default function home() {
  return (
    <Container fluid>
      <Row>
        <Col md={12}>
          <Card className="text-center">
            <Card.Body className="py-5">
              <h2 className="mb-4">Bienvenido al Dashboard de Estudiantes</h2>
              <p className="lead text-muted">
                Selecciona una opción del menú para comenzar
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}