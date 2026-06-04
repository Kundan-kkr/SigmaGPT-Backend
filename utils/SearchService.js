const searchGoogle = async (query) => {
  try {
    const response = await fetch(
      "https://google.serper.dev/search",
      {
        method: "POST",
        headers: {
          "X-API-KEY": process.env.SERPER_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          q: query,
        }),
      }
    );

    const data = await response.json();

    return data.organic?.slice(0, 5) || [];
  } catch (err) {
    console.error("Search Error:", err);
    return [];
  }
};

export default searchGoogle;