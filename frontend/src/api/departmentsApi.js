import api from "./api";

export const getDepartments = () =>
  api.get("/departments").then((res) => res.data);

export const getDepartmentById = (id) =>
  api.get(`/departments/${id}`).then((res) => res.data);