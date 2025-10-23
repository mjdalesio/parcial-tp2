const users = [
  { id: 1, name: "Juan Pérez", email: "juan@example.com", age: 28 },
  { id: 2, name: "Matias Dalesio", email: "dalesiomatias@gmail.com", age: 29 },
  { id: 28, name: "Cosme Fulanito", email: "Cosme@example.com", age: 81 },
  { id: 31, name: "Marta Gonzales", email: "marta@example.com", age: 12 },
];

// id autogenerado e inserción
const postUser = async (user) => {
  user.id = users[users.length - 1].id + 1; 
  users.push(user);
  return await user;
};

//  listado total
const getUsers = async () => {
  return await users;
};


const getUsersByAgeRange = async (range) => {
  const r = String(range || "").toLowerCase();
  let filterFn = () => true;

  if (r === "young") {
    filterFn = (u) => Number(u.age) >= 0 && Number(u.age) <= 29;
  } else if (r === "adult") {
    filterFn = (u) => Number(u.age) >= 30 && Number(u.age) <= 59;
  } else if (r === "senior") {
    filterFn = (u) => Number(u.age) >= 60;
  }

  const data = users.filter(filterFn);
  return { total: data.length, data };
};


const putUser = async (id, prod) => {
  const idx = users.findIndex((u) => u.id == id);
  if (idx == -1) {
    return "Error. No se encontró el id.";
  } else {
    const newUser = { ...users[idx], ...prod };
    users.splice(idx, 1, newUser);
    return newUser;
  }
};

export default {
  postUser,
  getUsers,
  getUsersByAgeRange,
  putUser,
};