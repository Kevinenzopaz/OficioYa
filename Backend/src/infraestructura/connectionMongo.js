/*import { MongoClient } from "mongodb";

const mongoUrl = "mongodb://localhost:27017";
const dbName = "nodejs_test";

let client;
let db;

const getConnection = async () => {
  try {
    if (!client) {
      client = new MongoClient(mongoUrl);
      await client.connect();
      db = client.db(dbName);
      console.log("🟢 Conectado a MongoDB");
    }
    return db;
  } catch (error) {
    console.error("🔴 Error conectando a MongoDB:", error);
    throw error;
  }
};

export { getConnection };*/