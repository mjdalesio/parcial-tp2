import usersService from "../service/users.service.js";


const postUser = async (req, res) => {
  const data = await usersService.postUser(req.body);
  res.send(data);
};

// Listado total
const getUsers = async (_req, res) => {
  const users = await usersService.getUsers();
  res.send(users);
};

// Estadísticas y detalle por rango
const getUsersByAgeRange = async (req, res) => {
  const { range } = req.params;
  const stats = await usersService.getUsersByAgeRange(range);
  res.send(stats);
};


const putUser = async (req, res) => {
  const { id } = req.params;
  const payload = req.body;
  const data = await usersService.putUser(id, payload);
  res.send(data);
};

export default {
  postUser,
  getUsers,
  getUsersByAgeRange,
  putUser
};