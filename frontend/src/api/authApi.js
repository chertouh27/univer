import api from "./api";

export const loginAdmin = (username, password) =>
  api.post("/auth/login", { username, password }).then((res) => res.data);