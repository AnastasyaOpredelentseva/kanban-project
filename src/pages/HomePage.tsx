import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { KanbanBoard } from "../components/KanbanBoard";

export function HomePage() {
  useDocumentTitle("Home");

  return (
    <section>
      <h1>Home</h1>
      <KanbanBoard />
    </section>
  );
}
