import api from "./api";

export const downloadReport = async (payload = {}) => {
  let response;
  try {
    response = await api.post("/generate-report", payload, { responseType: "blob", timeout: 120000 });
  } catch (error) {
    const body = error.response?.data;
    if (body instanceof Blob) {
      try {
        const details = JSON.parse(await body.text());
        throw new Error(details.error || "The report could not be generated.");
      } catch (parseError) {
        if (parseError instanceof SyntaxError) throw new Error("The report service returned an invalid response.");
        throw parseError;
      }
    }
    throw error;
  }
  const url = window.URL.createObjectURL(new Blob([response.data], { type: "application/pdf" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `CyberShield-${payload.type || "overview"}-Report.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};
