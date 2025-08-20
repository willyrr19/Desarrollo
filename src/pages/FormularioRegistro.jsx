import React from 'react';
import { Container, Card, Form, Button, Stack } from 'react-bootstrap';

export default function FormularioRegistro() {
  return (
    <Container className="py-5" style={{ maxWidth: '500px' }}>
      <Card className="shadow-lg border-0">
        {/* Header */}
        <Card.Header 
          className="text-center py-4 text-white"
          style={{ 
            background: 'linear-gradient(135deg, #0962fcff, #084affff)',
            borderRadius: '0.5rem 0.5rem 0 0'
          }}
        >
          <h3 className="mb-0 fw-bold">Formulario de Registro</h3>
        </Card.Header>

        {/* Form Body */}
        <Card.Body className="p-4">
          <Form>
            {/* Stack layout para organizar los elementos verticalmente */}
            <Stack gap={4}>
              {/* Nombre completo */}
              <div>
                <Form.Label className="fw-semibold text-dark mb-2">
                  Nombre completo
                </Form.Label>
                <Form.Control
                  type="text"
                  defaultValue="William"
                  placeholder="Ingrese su nombre completo"
                  className="py-3"
                  style={{
                    border: '2px solid #e9ecef',
                    borderRadius: '0.5rem',
                    fontSize: '16px'
                  }}
                />
              </div>

              {/* Correo electrónico */}
              <div>
                <Form.Label className="fw-semibold text-dark mb-2">
                  Correo electrónico
                </Form.Label>
                <Form.Control
                  type="email"
                  defaultValue="William@example.com"
                  placeholder="Ingrese su correo electrónico"
                  className="py-3"
                  style={{
                    border: '2px solid #e9ecef',
                    borderRadius: '0.5rem',
                    fontSize: '16px'
                  }}
                />
              </div>

              {/* Programa académico */}
              <div>
                <Form.Label className="fw-semibold text-dark mb-2">
                  Programa académico
                </Form.Label>
                <Form.Select
                  className="py-3"
                  style={{
                    border: '2px solid #e9ecef',
                    borderRadius: '0.5rem',
                    fontSize: '16px'
                  }}
                >
                  <option value="">Seleccione uno</option>
                  <option value="ingenieria">Ingeniería</option>
                  <option value="administracion">Administración</option>
                  <option value="derecho">Derecho</option>
                  <option value="contaduria">Contaduría</option>
                  <option value="medicina">Medicina</option>
                  <option value="psicologia">Psicología</option>
                </Form.Select>
              </div>

              {/* Términos y condiciones */}
              <div>
                <Form.Check
                  type="checkbox"
                  id="terms"
                  label="Acepto los términos y condiciones"
                  className="text-muted"
                  style={{ fontSize: '14px' }}
                />
              </div>

              {/* Botón de registro */}
              <div className="text-center pt-3">
                <Button
                  type="submit"
                  size="lg"
                  className="px-5 py-3 fw-semibold"
                  style={{
                    background: 'linear-gradient(135deg, #28a745, #20c997)',
                    border: 'none',
                    borderRadius: '0.5rem',
                    fontSize: '16px'
                  }}
                >
                  Registrarse
                </Button>
              </div>
            </Stack>
          </Form>
        </Card.Body>
      </Card>

      <style jsx>{`
        .form-control:focus,
        .form-select:focus {
          border-color: #6c85c7 !important;
          box-shadow: 0 0 0 0.2rem rgba(108, 133, 199, 0.25) !important;
        }
        
        .btn:hover {
          background: linear-gradient(135deg, #218838, #1e7e34) !important;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(40, 167, 69, 0.3);
        }
        
        .form-check-input:checked {
          background-color: #0c4bf8ff;
          border-color: #084affff;
        }
      `}</style>
    </Container>
  );
}