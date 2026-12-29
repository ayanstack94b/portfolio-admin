const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const apiRequest = async (endpoint, options = {}) => {
  if (!API_BASE_URL) {
    throw new Error("API URL is not configured.");
  }

  const url = `${API_BASE_URL}${endpoint}`;

  let response;

  try {
    response = await fetch(url, {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  } catch {
    throw new Error("Unable to connect to the server. Please try again later.");
  }

  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error("The server returned an invalid response.");
  }

  if (!response.ok) {
    const error = new Error(
      result.message || "Something went wrong. Please try again.",
    );

    error.status = response.status;
    error.errors = result.errors || [];

    throw error;
  }

  return result;
};

export default apiRequest;
