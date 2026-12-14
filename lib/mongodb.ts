import type { MongoClient } from "mongodb";

declare global {
  var mongoClientPromise: Promise<MongoClient> | undefined;
}

export async function getMongoDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Missing required environment variable: MONGODB_URI");

  if (!globalThis.mongoClientPromise) {
    const { MongoClient } = await import("mongodb");
    globalThis.mongoClientPromise = new MongoClient(uri).connect().catch((error: unknown) => {
      globalThis.mongoClientPromise = undefined;
      throw error;
    });
  }
  const client = await globalThis.mongoClientPromise;
  return client.db(process.env.MONGODB_DB || undefined);
}
