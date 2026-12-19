import api from "./api";

export const predictAttack = async (data) => {
  const response = await api.post("/predict", data);
  return response.data;
};