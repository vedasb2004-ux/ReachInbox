
import { useState } from "react";
import Papa from "papaparse";
import { Upload, FileText } from "lucide-react";

interface Props {
  onEmailsChange: (emails: string[]) => void;
}

export default function FileUpload({ onEmailsChange }: Props) {
  const [fileName, setFileName] = useState("");
  const [count, setCount] = useState(0);
  const [error, setError] = useState("");

  const handleFile = (file?: File) => {
    if (!file) return;

    if (!/\.(csv|txt)$/i.test(file.name)) {
      setError("Please upload a CSV or TXT file.");
      return;
    }

    setError("");
    setFileName(file.name);

    const emailPattern =
      /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

    const processText = (text: string) => {
      const matches = text.match(emailPattern) || [];
      const emails = [...new Set(matches.map((e) => e.toLowerCase()))];

      setCount(emails.length);
      onEmailsChange(emails);
    };

    if (file.name.toLowerCase().endsWith(".csv")) {
      Papa.parse(file, {
        complete: (result) => {
          processText(
            result.data
              .map((row) =>
                Array.isArray(row) ? row.join(",") : String(row)
              )
              .join("\n")
          );
        },
        error: () => setError("Unable to read CSV file."),
      });
    } else {
      const reader = new FileReader();

      reader.onload = () => {
        processText(String(reader.result || ""));
      };

      reader.onerror = () => setError("Unable to read TXT file.");
      reader.readAsText(file);
    }
  };

  return (
    <div className="upload-box">
      <label className="upload-label">
        <Upload size={25} />
        <strong>Upload CSV or TXT file</strong>
        <span>Choose your email leads file</span>
        <input
          type="file"
          accept=".csv,.txt,text/csv,text/plain"
          onChange={(e) => handleFile(e.target.files?.[0])}
          hidden
        />
      </label>

      {fileName && (
        <div className="file-info">
          <FileText size={18} />
          {fileName}
          <strong>{count} emails detected</strong>
        </div>
      )}

      {error && <p className="error">{error}</p>}
    </div>
  );
}
