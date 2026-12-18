import { Client } from "@elastic/elasticsearch";
import dotenv from "dotenv";

dotenv.config();

const elasticsearchClient = new Client({
  node: process.env.ELASTICSEARCH_URL || "https://localhost:9200",
  auth: {
    username: process.env.ELASTICSEARCH_USERNAME || "elastic",
    password: process.env.ELASTICSEARCH_PASSWORD || "",
  },
  tls: {
    rejectUnauthorized: false,
  },
});

export const connectElasticsearch = async () => {
  try {
    const response = await elasticsearchClient.ping();
    console.log("Elasticsearch Connected Successfully");
    return response;
  } catch (error) {
    console.error("Elasticsearch Connection Failed:", error);
    throw error;
  }
};

export default elasticsearchClient;