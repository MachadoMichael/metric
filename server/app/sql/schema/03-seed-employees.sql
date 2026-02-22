-- Seed data for generic employees
INSERT INTO employee (name, email, active, hired_at) VALUES
  ('João Silva', 'joao.silva@metric.com', true, NOW()),
  ('Maria Santos', 'maria.santos@metric.com', true, NOW()),
  ('Carlos Oliveira', 'carlos.oliveira@metric.com', true, NOW()),
  ('Ana Costa', 'ana.costa@metric.com', true, NOW()),
  ('Pedro Ferreira', 'pedro.ferreira@metric.com', true, NOW())
ON CONFLICT DO NOTHING;
