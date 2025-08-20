import React from 'react';
import { Container, Card, Stack, Form, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Calculadora() {
  const operations = [
    'Suma',
    'Resta', 
    'Multiplicación',
    'División',
    'Seno',
    'Coseno',
    'Tangente'
  ];

  return (
    <div style={{ backgroundColor: '#e9ecef', minHeight: '100vh', padding: '2rem 0' }}>
      <Container style={{ maxWidth: '500px' }}>
        <Card className="shadow-lg border-0" style={{ backgroundColor: '#f8f9fa' }}>
          
          <Card.Header 
            className="text-center py-4 text-white"
            style={{ 
              background: 'linear-gradient(135deg, #0962fdff, #0244faff)',
              borderRadius: '0.5rem 0.5rem 0 0'
            }}
          >
            <h3 className="mb-0 fw-bold">Calculadora</h3>
          </Card.Header>

          <Card.Body className="p-4">
            <Stack gap={4}>
              
              {/* Radio buttons para operaciones usando Stack */}
              <Stack gap={3}>
                {operations.map((operation, index) => (
                  <div key={index} className="d-flex justify-content-between align-items-center">
                    <Form.Label className="fw-semibold text-dark mb-0" style={{ fontSize: '1.1rem' }}>
                      {operation}
                    </Form.Label>
                    <Form.Check
                      type="radio"
                      name="operation"
                      value={operation.toLowerCase()}
                    />
                  </div>
                ))}
              </Stack>

              {/* Campos de entrada usando Stack */}
              <Stack gap={3}>
                <Form.Group>
                  <Form.Control
                    type="number"
                    placeholder="Primer número"
                    className="py-3"
                    style={{
                      border: '2px solid #e9ecef',
                      borderRadius: '0.5rem',
                      fontSize: '16px'
                    }}
                  />
                </Form.Group>

                <Form.Group>
                  <Form.Control
                    type="number"
                    placeholder="Segundo número"
                    className="py-3"
                    style={{
                      border: '2px solid #e9ecef',
                      borderRadius: '0.5rem',
                      fontSize: '16px'
                    }}
                  />
                </Form.Group>

                <Form.Group>
                  <Form.Control
                    type="text"
                    placeholder="Resultado"
                    readOnly={true}
                    className="py-3"
                    style={{
                      border: '2px solid #e9ecef',
                      borderRadius: '0.5rem',
                      fontSize: '16px',
                      backgroundColor: '#f8f9fa',
                      color: '#6c757d'
                    }}
                  />
                </Form.Group>
              </Stack>

              {/* Botón usando Button component */}
              <div className="text-center pt-3">
                <Button
                  variant="primary"
                  size="lg"
                  className="px-5 py-3 fw-semibold"
                  style={{
                    background: 'linear-gradient(135deg, #007bff, #0056b3)',
                    border: 'none',
                    borderRadius: '2rem',
                    fontSize: '16px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'linear-gradient(135deg, #0056b3, #004085)';
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 4px 12px rgba(0, 123, 255, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'linear-gradient(135deg, #007bff, #0056b3)';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  Operar
                </Button>
              </div>

            </Stack>
          </Card.Body>
        </Card>
      </Container>

      <style jsx>{`
        .form-control:focus {
          border-color: #6c85c7 !important;
          box-shadow: 0 0 0 0.2rem rgba(108, 133, 199, 0.25) !important;
          outline: none;
        }
        
        .form-check-input:checked {
          background-color: #6c85c7;
          border-color: #6c85c7;
        }
        
        .form-check-input:focus {
          border-color: #6c85c7;
          box-shadow: 0 0 0 0.2rem rgba(108, 133, 199, 0.25);
        }
        
        .form-check-input:hover {
          border-color: #6c85c7;
        }
      `}</style>
    </div>
  );
}