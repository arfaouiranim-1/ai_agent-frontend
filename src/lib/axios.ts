import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
import { ApiUrl } from "../constants/constants";

const client = axios.create({ baseURL: ApiUrl.baseUrl });

export default function request<T>(configuration: AxiosRequestConfig) {
  const token = localStorage.getItem("token");

  if (token) {
    client.defaults.headers.common.Authorization = `Bearer ${token}`;
  }

  return client(configuration).then((response: AxiosResponse<T>) => response);
}
