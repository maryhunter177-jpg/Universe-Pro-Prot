export const checkBackendHealth = async () => {
  try {
    const response = await fetch('http://localhost:8000/api/health');
    return response.ok;
  } catch (error) {
    return false;
  }
};