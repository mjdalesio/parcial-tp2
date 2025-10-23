const validateUserCreate = async (req, res, next) => {
  const { name, email, age } = req.body || {};
  if (!name || !email || age === undefined) {
    return res.send('Campos obligatorios: "name", "email", "age".');
  }
  if (Number.isNaN(Number(age))) {
    return res.send('"age" debe ser un numero.');
  }
  next();
};

const validateUserPut = async (req, res, next) => {
  const { name, email, age } = req.body || {};
  if (!name || !email || age === undefined) {
    return res.send('"name", "email" y "age" son obligatorios.');
  }
  if (Number.isNaN(Number(age))) {
    return res.send('"age" debe ser un numero.');
  }
  next();
};

export default {
  validateUserCreate,
  validateUserPut
};