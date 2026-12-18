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

  const prompt = `Provide airport, railway station, highway/road, and last-mile local transport details to reach ${jyotirlinga.name} Jyotirlinga in India.`;

  const { text, modelUsed } = await generateWithFbAi({
    contents: prompt,
    timeout: 10000,
    config: {
      thinkingConfig: { thinkingLevel: "low" },
      systemInstruction:
        "You are a helpful tour guide for the 12 Jyotirlingas in India. Give accurate, concise season-based travel, crowd, and weather info.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          nearest_airport: {
            type: Type.OBJECT,
            description: "Nearest airport details to reach the temple.",
            properties: {
              name: {
                type: Type.STRING,
                description: "Name and IATA code of the nearest airport.",
              },
              distance: {
                type: Type.STRING,
                description:
                  "Approximate road distance and travel time from the airport to the temple.",
              },
              route: {
                type: Type.STRING,
                description:
                  "Best highway or transit route from the airport to the temple.",
              },
              info: {
                type: Type.STRING,
                description:
                  "Quick local travel tip (e.g., prepaid taxis, shuttle buses) from the airport.",
              },
            },
            required: ["name", "distance", "route", "info"],
          },
          nearest_railway: {
            type: Type.OBJECT,
            description: "Nearest railway station details to reach the temple.",
            properties: {
              name: {
                type: Type.STRING,
                description:
                  "Name and station code of the nearest major railway station.",
              },
              distance: {
                type: Type.STRING,
                description:
                  "Distance and travel time from the railway station to the temple.",
              },
              route: {
                type: Type.STRING,
                description:
                  "Best direct route from the railway station to the temple.",
              },
              info: {
                type: Type.STRING,
                description:
                  "Quick local guide info on autos, e-rickshaws, or buses from the station.",
              },
            },
            required: ["name", "distance", "route", "info"],
          },
          road_connectivity: {
            type: Type.OBJECT,
            description:
              "Highway and intercity bus/car connectivity to the temple.",
            properties: {
              name: {
                type: Type.STRING,
                description:
                  "Main national/state highways or major nearby hub cities connected by road.",
              },
              distance: {
                type: Type.STRING,
                description: "Typical road distances from major nearby cities.",
              },
              route: {
                type: Type.STRING,
                description:
                  "Primary highway route and state transport/private bus availability.",
              },
              info: {
                type: Type.STRING,
                description:
                  "Road condition notes, parking availability, or ghat driving tips.",
              },
            },
            required: ["name", "distance", "route", "info"],
          },
          local_transport: {
            type: Type.OBJECT,
            description: "Last-mile and local commute options near the temple.",
            properties: {
              name: {
                type: Type.STRING,
                description:
                  "Available local transport modes (auto-rickshaw, e-rickshaw, local bus, palki/pony).",
              },
              distance: {
                type: Type.STRING,
                description:
                  "Typical last-mile distance from local bus stands or parking zones to the temple gate.",
              },
              route: {
                type: Type.STRING,
                description:
                  "Main local drop-off points or pedestrian-only temple zones.",
              },
              info: {
                type: Type.STRING,
                description:
                  "Approximate local fare ranges and tips to avoid overcharging.",
              },
            },
            required: ["name", "distance", "route", "info"],
          },
        },
        required: [
          "nearest_airport",
          "nearest_railway",
          "road_connectivity",
          "local_transport",
        ],
      },
    },
  });

  const travelPlanData = JSON.parse(text);
  const updatedJyotirlinga = await Jyotirling.findByIdAndUpdate(
    id,
    {
      $set: {
        travelPlan: { ...travelPlanData, modelUsed },
      },
    },
    { runValidators: true, returnDocument: "after" },
  );
  if (!updatedJyotirlinga) throw new ApiError(404, "jyotirlingam not found");

  return NextResponse.json(
    {
      success: true,
      travelPlan: updatedJyotirlinga.travelPlan,
      modelUsed,
    },
    { status: 200 },
  );
});
