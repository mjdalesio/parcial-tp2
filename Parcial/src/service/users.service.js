import Factory from "../models/DAO/dao.factory.js";

const usersModel = await Factory("MEM");

const postUser = async (payload) => {
  const user = await usersModel.postUser(payload);
  return user;
};

const getUsers = async () => {
  const data = await usersModel.getUsers();
  return data;
};

const getUsersByAgeRange = async (range) => {
  const stats = await usersModel.getUsersByAgeRange(range);
  return stats;
};

const putUser = async (id, payload) => {
  const data = await usersModel.putUser(id, payload);
  return data;
};

export default {
  postUser,
  getUsers,
  getUsersByAgeRange,
  putUser
};