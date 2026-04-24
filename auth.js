const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const validator = require('validator');

const JWT_SECRET = process.env.JWT_SECRET || 'troca-essa-chave-para-uma-segura';

const users = [
  {
    id: 1,
    email: 'usuario@exemplo.com',
    passwordHash: bcrypt.hashSync('Senha123!', 10),
  },
];

function validateEmail(email) {
  return typeof email === 'string' && validator.isEmail(email);
}

function validatePassword(password) {
  return typeof password === 'string' && password.length >= 6;
}

async function login({ email, password }) {
  if (!validateEmail(email)) {
    throw new Error('Email inválido');
  }

  if (!validatePassword(password)) {
    throw new Error('Senha inválida. Deve ter pelo menos 6 caracteres.');
  }

  const user = users.find((u) => u.email === email.toLowerCase());
  if (!user) {
    throw new Error('Credenciais inválidas');
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    throw new Error('Credenciais inválidas');
  }

  const payload = {
    sub: user.id,
    email: user.email,
  };

  const token = jwt.sign(payload, JWT_SECRET, {
    expiresIn: '1h',
  });

  return { token };
}

async function demo() {
  try {
    const result = await login({
      email: 'usuario@exemplo.com',
      password: 'Senha123!',
    });
    console.log('Token:', result.token);
  } catch (error) {
    console.error('Erro:', error.message);
  }
}

if (require.main === module) {
  demo();
}

module.exports = { login };
