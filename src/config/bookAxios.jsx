import axios from "axios";

export const bookAxios = axios.create({
  baseURL: "https://openlibrary.org",
});

export const searchBooks = async (query) => {
  try {
    const response = await bookAxios.get("/search.json", {
      params: {
        q: query,
        limit: 8,
      },
    });

    console.log("api response:", response.data);
    console.log("book results:", response.data.docs);

    return response.data.docs || [];
  } catch (error) {
    console.error("open library api error:", error);
    throw error;
  }
};
