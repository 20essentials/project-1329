CREATE TABLE IF NOT EXISTS registers (
  register_id TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  access_key TEXT NOT NULL
);

INSERT INTO registers (register_id, username, access_key) VALUES
('3986190d-b906-42ae-9bf3-0e583ee58bbe', 'Daniel Smith', 'AK-001-XY92'),
('a1c3e9b2-5f47-4c35-92a4-1e8b7b0a1111', 'Maria Johnson', 'AK-002-QP77'),
('b29df2a4-0ce5-4c61-94a7-2d47f2dd2222', 'Carlos Lopez', 'AK-003-LM54'),
('c38ab913-4827-4ed9-b0e8-4e1535ee3333', 'Emily Davis', 'AK-004-ZA10'),
('d47cc1fa-931e-4f1a-b894-9c74e7ff4444', 'Michael Thompson', 'AK-005-VB33'),
('e56de2fb-8129-49f5-a329-0fa57d005555', 'Sofía Hernández', 'AK-006-TR81'),
('f67ef3cc-3c29-4b77-9a53-f2c09e006666', 'James Wilson', 'AK-007-WQ18'),
('a78ff4dd-2e10-4f98-b8e1-0d415e007777', 'Laura Martínez', 'AK-008-GH29'),
('b89aa5e1-1754-4034-8085-d9321f008888', 'Robert Brown', 'AK-009-NK72'),
('c90bb6f2-2fc9-48d3-9fce-b0fdbe009999', 'Ana Torres', 'AK-010-FR56'),
('d01cc7a3-6b14-4b4f-8c4a-1220bc010000', 'William Garcia', 'AK-011-SD44'),
('e12dd8b4-9c22-46bb-9a1d-3eb1ad011111', 'Paula Fernández', 'AK-012-KJ90');
