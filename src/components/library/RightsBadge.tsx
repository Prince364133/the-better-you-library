import { BookOpen, Brain, ScrollText } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { BookRecord } from "@/types/library";

/**
 * Editorial shelf tag rendered cleanly on public library specimen cards
 * (replaces internal compliance jargon while avoiding misleading "Banned" claims).
 */
export function RightsBadge({ book }: { book: BookRecord }) {
  if (book.collection === "hidden-shelf") {
    return (
      <Badge tone="gold" icon={<Brain className="h-3.5 w-3.5" />}>
        {book.editorialTag}
      </Badge>
    );
  }

  if (book.collection === "pd-candidate") {
    return (
      <Badge tone="neutral" icon={<ScrollText className="h-3.5 w-3.5" />}>
        {book.editorialTag}
      </Badge>
    );
  }

  return (
    <Badge tone="brand" icon={<BookOpen className="h-3.5 w-3.5" />}>
      {book.editorialTag}
    </Badge>
  );
}
