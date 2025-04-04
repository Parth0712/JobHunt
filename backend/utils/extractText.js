import fs from "fs";
import path from "path";
import pdfParse from "pdf-parse";

const extractTextFromFile = async (filePath) => {
  try {
    // Resolve the absolute path
    const resolvedPath = path.resolve(filePath);

    // Check if file exists before reading
    if (!fs.existsSync(resolvedPath)) {
      throw new Error(`File not found: ${resolvedPath}`);
    }

    // Read file and extract text
    const dataBuffer = fs.readFileSync(resolvedPath);
    const data = await pdfParse(dataBuffer);
    return data.text;
  } catch (error) {
    console.error("Error extracting text:", error.message);
    return "";
  }
};

export default extractTextFromFile;
