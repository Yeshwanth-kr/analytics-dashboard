import mongoose from "mongoose";
import { z } from "zod";

// 1. Define the Mongoose Schema
const dataPointSchema = new mongoose.Schema({
  intensity: Number,
  likelihood: Number,
  relevance: Number,
  year: Number,
  startYear: String,
  endYear: String,
  country: String,
  topics: String,
  region: String,
  city: String,
  sector: String,
  pest: String,
  source: String,
  swot: String,
  added: String,
  published: String,
  url: String,
  title: String,
  insight: String,
  impact: String,
});

// 2. Export the Mongoose Model
export const DataPointModel = mongoose.model("DataPoint", dataPointSchema);

// 3. Keep Zod validation for your API logic
export const insertDataPointSchema = z.object({
  intensity: z.number().optional().nullable(),
  likelihood: z.number().optional().nullable(),
  relevance: z.number().optional().nullable(),
  year: z.number().optional().nullable(),
  startYear: z.string().optional().nullable(),
  endYear: z.string().optional().nullable(),
  country: z.string().optional().nullable(),
  topics: z.string().optional().nullable(),
  region: z.string().optional().nullable(),
  city: z.string().optional().nullable(),
  sector: z.string().optional().nullable(),
  pest: z.string().optional().nullable(),
  source: z.string().optional().nullable(),
  swot: z.string().optional().nullable(),
  added: z.string().optional().nullable(),
  published: z.string().optional().nullable(),
  url: z.string().optional().nullable(),
  title: z.string().optional().nullable(),
  insight: z.string().optional().nullable(),
  impact: z.string().optional().nullable(),
});

// 4. Export Types for your frontend
export type InsertDataPoint = z.infer<typeof insertDataPointSchema>;
export type DataPoint = InsertDataPoint & { _id: string };