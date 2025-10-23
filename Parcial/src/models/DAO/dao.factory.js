import usersModelMemory from "../users.model.js";

const Factory = async (type) => {
  switch (type) {
    case "MEM":
      console.log("Persistiendo en la memoria del servidor.");
      return await usersModelMemory;
    default:
      console.log("Persistiendo usuarios en memoria (default).");
      return await usersModelMemory;
  }
};

export default Factory;