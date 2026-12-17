import { useEffect, useState } from "react";
import ResourceCard from "./components/ResourceCard";
import type { Resource } from "./types/Resource";
import "./App.css";

function App() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/books");

        if (!response.ok) {
          throw new Error("Failed to retrieve resources");
        }

        const data: Resource[] = await response.json();

        setResources(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  return (
    <div className="container">
      <header>
        <h1>Campus Imnida Library</h1>
        <p>Online Library</p>
      </header>

      <h2>Available Books</h2>

      {loading && <p>Loading resources...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="resource-list">
          {resources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
