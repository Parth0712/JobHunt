import axios from "axios";
import extractTextFromFile from "./extractText.js";


const analyzeResume = async (filePath) => {
  try {
    const extractedText = await extractTextFromFile(filePath);

    if (!extractedText.trim()) {
      throw new Error("No text extracted from the resume file.");
    }

    console.log("Extracted Resume Text:\n", extractedText);

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent`,
      {
        contents: [
          {
            parts: [
              {
                text: `"Analyze the following resume content and provide concise feedback in 10 bullet points: and completely  don't used  * sign \n\n${extractedText}`,
              },
            ],
          },
        ],
      },
      {
        headers: { "Content-Type": "application/json" },
        params: { key: process.env.AI_API_KEY },
      }
    );

    const feedback = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || "No feedback received";

    console.log("AI Resume Feedback:\n", feedback);

    return { feedback };
  } catch (error) {
    console.error("AI API Error:", error?.response?.data || error.message);
    return { error: "Failed to analyze resume" };
  }
};

export default analyzeResume;
