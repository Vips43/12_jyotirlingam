import mongoose from "mongoose";

const transitPoint = {
  name: String,
  distance: String,
  route: String,
  info: String,
};

export const travelPlanSchema = new mongoose.Schema(
  {
    nearest_airport: transitPoint,
    nearest_railway: transitPoint,
    road_connectivity: transitPoint,
    local_transport: transitPoint,
    modelUsed: String,
  },
  { _id: false, timestamps: true },
);

export const tirthAndFestivalsSchema = new mongoose.Schema(
  {
    festivals: [
      {
        name: String,
        celebratedOn: String,
        significance: String,
      },
    ],
    nearby_tirths: [
      {
        name: String,
        distance: String,
        description: String,
      },
    ],
    modelUsed: String,
  },
  { _id: false, timestamps: true },
);

export const seasonSchema = new mongoose.Schema(
  {
    modelUsed: String,
    best_time: String, // e.g., "October to March"
    peak_crowd: String, // e.g., "Shravan month & Maha Shivaratri"
    weather_notes: String, // Useful for AI packing & itinerary warnings (e.g., Kedarnath winter closure)
    modelUsed: String,
  },
  { _id: false, timestamps: true },
);

const hotelOptionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    priceRange: { type: String, required: true },
    distanceFromTemple: String,
    highlights: [String],
    bookingTip: String,
  },
  { _id: false },
);

const maxTwo = {
  validator: (val) => val.length <= 2,
  message: "Maximum 2 options allowed",
};

export const accommodationSchema = new mongoose.Schema(
  {
    luxury: {
      type: [hotelOptionSchema],
      default: [],
      validate: maxTwo,
    },
    midRange: {
      type: [hotelOptionSchema],
      default: [],
      validate: maxTwo,
    },
    budget: {
      type: [hotelOptionSchema],
      default: [],
      validate: maxTwo,
    },
    dharmashalaNote: String,
    modelUsed: String,
  },
  { _id: false, timestamps: true },
);

// Local Food & Pilgrim Guide Tips
export const localGuideSchema = new mongoose.Schema(
  {
    bestLocalFood: [
      {
        dishName: { type: String, required: true }, // e.g., "Misal Pav", "Poha Jalebi"
        description: String,
        whereToTry: String, // e.g., "Near East Gate Chowk"
        approxPrice: String, // e.g., "₹60 - ₹120"
        isSatvik: { type: Boolean, default: true }, // Helpful for fasting pilgrims (no onion/garlic)
      },
    ],
    proTips: [
      {
        category: {
          type: String,
          enum: ["Darshan", "Scam Alert", "Packing", "Transport", "General"],
          default: "General",
        },
        tip: { type: String, required: true },
      },
    ],
    modelUsed: String,
  },
  { _id: false, timestamps: true },
);

export const aartiTimingSchema = new mongoose.Schema(
  {
    name: String,
    timing: String,
  },
  { _id: false },
);

// Inside jyotirlingSchema:
