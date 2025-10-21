import { GoogleGenAI, Type } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileSchema = {
    type: Type.OBJECT,
    properties: {
        name: {
            type: Type.STRING,
            description: "The filename, including extension (e.g., 'index.html', 'style.css', 'script.js').",
        },
        content: {
            type: Type.STRING,
            description: "The complete code or content for this file. Do not include <script> or <style> tags.",
        },
    },
    required: ["name", "content"],
};

const codeGenerationSchema = {
    type: Type.OBJECT,
    properties: {
        htmlFiles: {
            type: Type.ARRAY,
            description: "An array of file objects for the HTML structure. For simple components, one 'index.html' is enough. For multi-page structures, provide multiple files.",
            items: fileSchema,
        },
        cssFiles: {
            type: Type.ARRAY,
            description: "An array of file objects for CSS styles. Can be split into multiple files for organization (e.g., 'variables.css', 'layout.css').",
            items: fileSchema,
        },
        files: {
            type: Type.ARRAY,
            description: "An array of file objects for any other required assets, like JavaScript or JSON. If logic is complex, modularize it into multiple files. If no extra files are needed, return an empty array.",
            items: fileSchema,
        },
    },
    required: ["htmlFiles", "cssFiles", "files"],
};

interface FileResponse {
  name: string;
  content: string;
}

interface CodeResponse {
  htmlFiles: FileResponse[];
  cssFiles: FileResponse[];
  files: FileResponse[];
}

export async function generateCode(prompt: string): Promise<CodeResponse> {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-pro",
            contents: `Generate a complete, self-contained web component based on the following request: "${prompt}". Provide arrays of file objects for HTML, CSS, and any necessary auxiliary files (like JavaScript or JSON). For complex requests, please split the code into multiple, logically-named files (e.g., 'index.html', 'about.html' for HTML; 'main.css', 'components.css' for CSS; 'main.js', 'utils.js' for JS). Ensure the code is modern, efficient, and fully functional. Do not use external libraries unless explicitly asked.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: codeGenerationSchema,
                temperature: 0.2, 
            },
        });

        const jsonString = response.text;
        const parsedCode: CodeResponse = JSON.parse(jsonString);
        
        // Basic validation
        if (!Array.isArray(parsedCode.htmlFiles) || !Array.isArray(parsedCode.cssFiles) || !Array.isArray(parsedCode.files)) {
             throw new Error("Invalid response format: files arrays are missing.");
        }
        
        return parsedCode;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate code from the API.");
    }
}