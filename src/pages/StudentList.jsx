import React from 'react';
import { Container, Card, Table, Button, Stack } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function StudentList() {
  const students = [
    {
      id: 1,
      name: "Laura Gómez",
      email: "laura@example.com",
      program: "Ingeniería",
      birthDate: "2001-03-12"
    },
    {
      id: 2,
      name: "Carlos Ruíz",
      email: "carlos@example.com",
      program: "Administración",
      birthDate: "1999-07-25"
    },
    {
      id: 3,
      name: "Andrea Pérez",
      email: "andrea@example.com",
      program: "Derecho",
      birthDate: "2002-11-04"
    },
    {
      id: 4,
      name: "David Torres",
      email: "david@example.com",
      program: "Ingeniería",
      birthDate: "2000-02-18"
    },
    {
      id: 5,
      name: "Lucía Martínez",
      email: "lucia@example.com",
      program: "Contaduría",
      birthDate: "2003-05-30"
    }
  ];

  return (
    <Container className="py-4">
      <Card className="shadow-sm">
        {/* Header */}
        <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center py-3">
          <h4 className="mb-0 fw-bold">Listado de Estudiantes</h4>
          <Button variant="light" size="sm" className="rounded-circle p-2">
            <span className="fw-bold fs-5">+</span>
          </Button>
        </Card.Header>

        {/* Table */}
        <Card.Body className="p-0">
          <Table responsive className="mb-0">
            <thead className="bg-light">
              <tr>
                <th className="px-4 py-3 fw-bold text-muted">#</th>
                <th className="px-4 py-3 fw-bold text-muted">Nombre</th>
                <th className="px-4 py-3 fw-bold text-muted">Correo</th>
                <th className="px-4 py-3 fw-bold text-muted">Programa</th>
                <th className="px-4 py-3 fw-bold text-muted">Fecha de nacimiento</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-bottom">
                  <td className="px-4 py-4 fw-medium">{student.id}</td>
                  <td className="px-4 py-4 fw-medium">{student.name}</td>
                  <td className="px-4 py-4 text-primary">{student.email}</td>
                  <td className="px-4 py-4">{student.program}</td>
                  <td className="px-4 py-4">{student.birthDate}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>

        {/* Footer with pagination */}
        <Card.Footer className="bg-white border-top d-flex justify-content-between align-items-center py-3">
          <div className="text-muted">
            Mostrando 1 a 5 de 25 estudiantes
          </div>
          
          <Stack direction="horizontal" gap={1}>
            <Button variant="outline-secondary" size="sm" disabled>
              Anterior
            </Button>
            <Button variant="primary" size="sm">
              1
            </Button>
            <Button variant="outline-secondary" size="sm">
              2
            </Button>
            <Button variant="outline-secondary" size="sm">
              3
            </Button>
            <Button variant="outline-secondary" size="sm">
              Siguiente
            </Button>
          </Stack>
        </Card.Footer>
      </Card>
    </Container>
  );
}