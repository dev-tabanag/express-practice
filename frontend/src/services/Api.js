import { Http } from "./Http";

const Api = {
  login: (email, password) => {
    return Http.post("/api/User/Login", { email, password });
  },

  register: (firstName, lastName, email, password, age) => {
    return Http.post("/api/User/Register", {
      firstName,
      lastName,
      email,
      password,
      age,
    });
  },
};

export default Api;
