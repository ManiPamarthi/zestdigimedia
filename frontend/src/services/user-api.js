import http from "../http";

const createUser = (data) => {
  return http.post("/api/users", data);
};

const getUser = () => {
  return http.get('/api/users');
}

const DataServices = {
  createUser,
  getUser,
}

export default DataServices;