import connectDB from "@/lib/connectDB";
import { ApiError, withErrorHandler } from "@/lib/errorHandler";
import generateWithFbAi from "@/lib/gemini";
import Jyotirling from "@/models/jyotirlingam.model";
import { Type } from "@google/genai";
import { NextResponse } from "next/server";

export const PATCH = withErrorHandler(async (req, { params }) => {
  await connectDB();
  const { id } = await params;

  const jyotirlinga = await Jyotirling.findById(id).select("name");
  if (!jyotirlinga) {
    throw new ApiError(404, "jyotirlinga not found");
  }

  const prompt = `Provide temple overview details for ${jyotirlinga.name} Jyotirlinga in India, including Hindi Devanagari name, meaning, short summary, history, architecture, and darshan/aarti information.`;

  const { text } = await generateWithFbAi({
    contents: prompt,
    timeout: 15000,
    config: {
      thinkingConfig: { thinkingLevel: "minimal" },
      systemInstruction:
        "You are a helpful tour guide for the 12 Jyotirlingas in India. Return accurate, concise temple details and darshan information.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          hindiName: {
            type: Type.STRING,
            description: "Hindi Devanagari name of the Jyotirlinga.",
          },
          meaning: {
            type: Type.STRING,
            description: "Short meaning of the Jyotirlinga's name.",
          },
          shortSummary: {
            type: Type.STRING,
            description: "A concise 2-3 sentence summary about the temple.",
          },
          history: {
            type: Type.STRING,
            description: "History of the Jyotirlinga in 1 to 2 paragraphs.",
          },
          architecture: {
            type: Type.STRING,
            description: "Architectural style and notable design features.",
          },
          darshanInfo: {
            type: Type.OBJECT,
            properties: {
              timings: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description:
                  "Darshan timings from morning to night (e.g., '5:00 AM - 12:00 PM').",
              },
              aartiTimings: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: {
                      type: Type.STRING,
                      description: "Name of the aarti.",
                    },
                    timing: {
                      type: Type.STRING,
                      description: "Timing of the aarti.",
                    },
                  },
                  required: ["name", "timing"],
                },
                description: "Daily aarti schedule from morning to night.",
              },
              dressCode: {
                type: Type.OBJECT,
                properties: {
                  male: {
                    type: Type.STRING,
                    description: "Recommended or required dress code for men.",
                  },
                  female: {
                    type: Type.STRING,
                    description:
                      "Recommended or required dress code for women.",
                  },
                },
                required: ["male", "female"],
              },
              vipDarshanAvailable: {
                type: Type.STRING,
                description:
                  "Brief info on whether VIP/Sugam darshan is available and how to book.",
              },
              officialWebsite: {
                type: Type.STRING,
                description: "Official temple trust website URL if available.",
              },
            },
            required: [
              "timings",
              "aartiTimings",
              "dressCode",
              "vipDarshanAvailable",
              "officialWebsite",
            ],
          },
        },
        required: [
          "hindiName",
          "meaning",
          "shortSummary",
          "history",
          "architecture",
          "darshanInfo",
        ],
      },
    },
  });

  const templeInfoData = JSON.parse(text);
  const updatedJyotirlinga = await Jyotirling.findByIdAndUpdate(
    id,
    {
      $set: {
        hindiName: templeInfoData.hindiName,
        meaning: templeInfoData.meaning,
        shortSummary: templeInfoData.shortSummary,
        history: templeInfoData.history,
        architecture: templeInfoData.architecture,
        darshanInfo: templeInfoData.darshanInfo,
      },
    },
    { runValidators: true, returnDocument: "after" },
  );
  if (!updatedJyotirlinga) throw new ApiError(404, "jyotirlingam not found");

  return NextResponse.json(
    {
      success: true,
      templeInfo: {
        hindiName: updatedJyotirlinga.hindiName,
        meaning: updatedJyotirlinga.meaning,
        shortSummary: updatedJyotirlinga.shortSummary,
        history: updatedJyotirlinga.history,
        architecture: updatedJyotirlinga.architecture,
        darshanInfo: updatedJyotirlinga.darshanInfo,
      },
    },
    { status: 200 },
  );
});
