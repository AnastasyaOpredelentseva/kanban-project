import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function AboutPage() {
  useDocumentTitle("About");

  return (
    <section>
      <h1>About</h1>
      <p>
        This is a test project created to evaluate the capabilities of an AI
        agent in a real development workflow. The goal of the project is to
        observe how effectively the agent can generate, refactor, and maintain a
        React-based codebase, as well as follow modern development practices and
        architectural patterns. It is not intended for production use. Instead,
        it serves as an experimental environment to assess code quality,
        consistency, and the agent’s ability to handle incremental changes and
        complex tasks. All features and implementations are part of this
        evaluation process.
      </p>
    </section>
  );
}
