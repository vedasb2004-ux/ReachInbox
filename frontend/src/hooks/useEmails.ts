
import { useCallback, useEffect, useState } from "react";
import { emailService } from "../services/email.service";
import type { Email, EmailStats } from "../types";

export function useEmails() {
  const [scheduled, setScheduled] = useState<Email[]>([]);
  const [sent, setSent] = useState<Email[]>([]);

  const [stats, setStats] = useState<EmailStats>({
    totalEmails: 0,
    scheduledEmails: 0,
    sentEmails: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [scheduledData, sentData, statsData] =
        await Promise.all([
          emailService.getScheduled(),
          emailService.getSent(),
          emailService.getStats(),
        ]);

      setScheduled(scheduledData);
      setSent(sentData);
      setStats(statsData);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load emails"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return {
    scheduled,
    sent,
    stats,
    loading,
    error,
    refresh,
  };
}
