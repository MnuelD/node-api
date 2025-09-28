// Simples armazenamento em memória (substituir por BD em produção)
const users = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Ana', email: 'ana@example.com' },
  { id: 3, name: 'Sandra', email: 'sandra@example.com' },
  { id: 4, name: 'Antonia', email: 'antronia@example.com' },
  { id: 5, name: 'Manuela', email: 'manuela@example.com' }
];

let nextId = 2;

exports.list = (req, res) => {
  res.json(users);
};

exports.register = (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: 'name and email are required' });
  }

  const user = { id: nextId++, name, email };
  users.push(user);
  res.status(201).json(user);
};
