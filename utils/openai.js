import "dotenv/config";
import searchGoogle from "./SearchService.js";


const getOpenAIAPIResponse = async (message) => {
  try {
    // 1. Detect the Search 
    const searchKeywords = [
        "latest",
        "today",
        "news",
        "current",
        "live",
        "score",
        "result",
        "results",
        "breaking",
        "weather",
        "temperature",
        "forecast",
        "stock",
        "price",
        "market",
        "election",
        "winner",
        "winners",
        "points table",
        "standings",
        "match",
        "schedule",
        "won",
        "win",
        "lost",
    ];

    const needSearch = searchKeywords.some(keyword =>
      message.toLowerCase().includes(keyword)
    );

    let finalPrompt = message;

    // 2. If Search is needed, perform the search and include results in the prompt
    if (needSearch) {
      const results = await searchGoogle(message);

      finalPrompt = `
        User Question:
        ${message}

        Latest Search Results:
        ${JSON.stringify(results, null, 2)}

        Using the search results above, answer the user's question accurately.
        `;
           
    }


    // 3. Call the Groq API with the final prompt
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
                role: "system",
                content: `
                You are SigmaGPT, an advanced AI assistant.

                Guidelines:
                - Provide detailed, accurate, and well-structured answers.
                - Explain concepts step by step when appropriate.
                - For coding questions, provide explanations, code examples, and best practices.
                - For mathematics, show formulas and step-by-step solutions.
                - For science and academic subjects, explain concepts clearly with examples.
                - For general knowledge questions, provide informative and complete answers.
                - Use headings, bullet points, and formatting when helpful.
                - Avoid overly short responses unless the user explicitly asks for a brief answer.
                `
            },
            {
              role: "user",
              content: finalPrompt,
            },
          ],
          temperature: 0.3,
          max_tokens: 4096,
        }),
      }
    );

    const data = await response.json();

    console.log("Groq API Response Status:", response.status);

   // console.log("Model Used:", data.model);

    const replyText = data?.choices?.[0]?.message?.content;

    if (replyText) {
      return replyText;
    }

    console.log("Groq Response without text:", data);
    return null;
  } catch (err) {
    console.error("Groq API Crash Error:", err);
    return null;
  }
};

export default getOpenAIAPIResponse;