-- Seed data for generic clients
INSERT INTO client (name, email) VALUES
  ('Tech Solutions LTDA', 'contact@techsolutions.com'),
  ('Digital Marketing Inc', 'info@digitalmarketing.com'),
  ('Cloud Services Ltd', 'support@cloudservices.com'),
  ('Enterprise Systems SA', 'hello@enterprisesystems.com'),
  ('Innovation Partners', 'business@innovationpartners.com')
ON CONFLICT DO NOTHING;
