
import { elasticClient } from "../config/elasticsearch";

export const indexEmail = async (email: any) => {
  await elasticClient.index({
    index: "emails",
    id: String(email.id),
    document: {
      recipient: email.recipient,
      subject: email.subject,
      body: email.body,
      status: email.status
    }
  });
};

export const searchEmails = async (query: string) => {
  const result = await elasticClient.search({
    index: "emails",
    query: {
      multi_match: {
        query,
        fields: ["recipient", "subject", "body"]
      }
    }
  });

  return result.hits.hits;
};
