import mongoose from "mongoose";
import {
  tirthAndFestivalsSchema,
  travelPlanSchema,
  seasonSchema,
  accommodationSchema,
  localGuideSchema,
  aartiTimingSchema,
} from "./other.models.js";

const jyotirlingSchema = new mongoose.Schema(
  {
    order: { type: Number, required: true, unique: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    name: { type: String, required: true },
    hindiName: String,

    location: {
      city: String,
      district: String,
      state: String,
      coordinates: {
        lat: Number,
        lng: Number,
      },
    },

    heroImg: [String],
    gallery: [String],

    meaning: String,
    shortSummary: String,
    history: String,
    architecture: String,

    darshanInfo: {
      timings: [String],
      aartiTimings: [aartiTimingSchema],
      dressCode: { male: String, female: String },
      vipDarshanAvailable: String,
      officialWebsite: String,
    },

    travelPlan: travelPlanSchema,
    accommodation: accommodationSchema,
    localGuide: localGuideSchema,
    tirthAndFestival: tirthAndFestivalsSchema,
    season: seasonSchema,
  },
  { timestamps: true },
);

const Jyotirling =
  mongoose.models.Jyotirling || mongoose.model("Jyotirling", jyotirlingSchema);

export default Jyotirling;
