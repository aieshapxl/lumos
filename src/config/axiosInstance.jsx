import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://api.open-meteo.com/v1",
});

// axiosInstance.interceptors.response.use(
//   (response) => {
//     console.log("in interceptors - ", response);
//     return response;
//   },
//   (error) => {
//     console.log(error);
//   },
// );
