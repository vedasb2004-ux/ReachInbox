
import { Inbox } from "lucide-react";

interface Props {
  title: string;
  description: string;
}

export default function EmptyState({
  title,
  description,
}: Props) {
  return (
    <div className="empty-state">
      <Inbox size={42} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
