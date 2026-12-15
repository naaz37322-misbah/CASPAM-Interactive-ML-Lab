
export default async (request) => {
  if (request.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      { status: 405, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const apiKey = Netlify.env.get("AI_API_KEY");

    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: "AI_API_KEY is not configured in Netlify." }),
        { status: 503, headers: { "Content-Type": "application/json" } }
      );
    }

    const { question } = await request.json();

    if (typeof question !== "string" || !question.trim()) {
      return new Response(
        JSON.stringify({ error: "Please enter a question." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    if (question.length > 3000) {
      return new Response(
        JSON.stringify({ error: "Question is too long. Please keep it under 3000 characters." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const result = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        instructions: "You are a helpful Mathematics and Machine Learning tutor. Explain answers in clear, easy English. Solve numerical questions step by step, show formulas, substitutions and final answers. If a question is ambiguous, explain what information is missing.",
        input: question.trim(),
        max_output_tokens: 1000
      })
    });

    const data = await result.json();

    if (!result.ok) {
      return new Response(
        JSON.stringify({ error: "AI provider error. Check the API key and account." }),
        { status: 502, headers: { "Content-Type": "application/json" } }
      );
    }

    const answer = data.output
      ?.filter(item => item.type === "message")
      .flatMap(item => item.content || [])
      .filter(item => item.type === "output_text")
      .map(item => item.text)
      .join("\n");

    return new Response(
      JSON.stringify({ answer: answer || "No answer was generated." }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );

  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Something went wrong. Please try again." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};
      
