import { DataPointModel, type DataPoint, type InsertDataPoint } from "@shared/schema";

export interface IStorage {
  getDataPoints(filters: {
    endYear?: string;
    topic?: string;
    sector?: string;
    region?: string;
    pest?: string;
    source?: string;
    swot?: string;
    country?: string;
    city?: string;
    limit?: number;
  }): Promise<DataPoint[]>;
  
  getFilterOptions(): Promise<{
    endYears: (string | null)[];
    topic: (string | null)[];
    sectors: (string | null)[];
    regions: (string | null)[];
    pests: (string | null)[];
    sources: (string | null)[];
    countries: (string | null)[];
    cities: (string | null)[];
  }>;

  createDataPoint(data: InsertDataPoint): Promise<DataPoint>;
  seedData(): Promise<void>;
}

export class MongoStorage implements IStorage {
  async getDataPoints(filters: any): Promise<DataPoint[]> {
    const query: any = {};

    // Map filters to MongoDB query object
    if (filters.endYear) query.endYear = filters.endYear;
    if (filters.topic) query.topics = filters.topic;
    if (filters.sector) query.sector = filters.sector;
    if (filters.region) query.region = filters.region;
    if (filters.pest) query.pest = filters.pest;
    if (filters.source) query.source = filters.source;
    if (filters.swot) query.swot = filters.swot;
    if (filters.country) query.country = filters.country;
    if (filters.city) query.city = filters.city;

    let mongoQuery = DataPointModel.find(query);

    if (filters.limit) {
      mongoQuery = mongoQuery.limit(filters.limit);
    }

    const results = await mongoQuery.lean();
    // Map _id to id to maintain frontend compatibility
    return results.map(r => ({
      ...r,
      id: r._id.toString(),
      topic: (r as any).topics
     })) as unknown as DataPoint[];
  }

async getFilterOptions(): Promise<Awaited<ReturnType<IStorage['getFilterOptions']>>> {
  // Define the helper with an explicit return type
  const getDistinct = async (field: string): Promise<(string | null)[]> => {
    const results = await DataPointModel.distinct(field, { 
      [field]: { $exists: true, $ne: "" } 
    });
    // Cast to the expected type
    return results as (string | null)[];
  };

  const [endYears, topic, sectors, regions, pests, sources, countries, cities] = await Promise.all([
    getDistinct("endYear"),
    getDistinct("topics"),
    getDistinct("sector"),
    getDistinct("region"),
    getDistinct("pest"),
    getDistinct("source"),
    getDistinct("country"),
    getDistinct("city"),
  ]);

  return { endYears, topic, sectors, regions, pests, sources, countries, cities };
}

  async createDataPoint(data: InsertDataPoint): Promise<DataPoint> {
    const result = await DataPointModel.create(data);
    return { ...result.toObject(), id: result._id.toString() } as unknown as DataPoint;
  }

  async seedData() {
    const count = await DataPointModel.countDocuments();
    if (count > 0) return;

    console.log("🌱 Seeding MongoDB with real JSON data...");
    
    try {
      const fs = await import("fs/promises");
      const path = await import("path");
      // Note: check if this path exists on your local machine
      const dataPath = path.join(process.cwd(), "attached_assets", "jsondata_1769701185017.json");
      const rawData = await fs.readFile(dataPath, "utf-8");
      const jsonData = JSON.parse(rawData);

      const insertData = jsonData.map((item: any) => ({
        intensity: item.intensity !== "" ? Number(item.intensity) : null,
        likelihood: item.likelihood !== "" ? Number(item.likelihood) : null,
        relevance: item.relevance !== "" ? Number(item.relevance) : null,
        year: item.start_year !== "" ? Number(item.start_year) : null,
        startYear: String(item.start_year || ""),
        endYear: String(item.end_year || ""),
        country: item.country || "",
        topic: item.topic || "",
        region: item.region || "",
        city: item.city || "",
        sector: item.sector || "",
        pest: item.pestle || "",
        source: item.source || "",
        swot: item.swot || "",
        added: item.added || "",
        published: item.published || "",
        url: item.url || "",
        title: item.title || "",
        insight: item.insight || "",
        impact: String(item.impact || ""),
      }));

      await DataPointModel.insertMany(insertData);
      console.log(`✅ Seeding complete. Inserted ${insertData.length} records.`);
    } catch (error) {
      console.error("❌ Error seeding from JSON:", error);
    }
  }
}

export const storage = new MongoStorage();