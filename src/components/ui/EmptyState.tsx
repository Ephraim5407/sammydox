import type { ReactNode } from "react";
import { PackageSearch } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="empty-state" role="status" aria-live="polite">
      <div className="panel__icon" aria-hidden="true">
        <PackageSearch size={20} />
      </div>
      <h3>{title}</h3>
      <p className="panel__text prose">{description}</p>
      {action}
    </div>
  );
}
