import api from "./api";

export const uploadCSV = async (file) => {
  const formData = new FormData();

  formData.append("file", file);

  const response = await api.post("/predict-csv", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};
