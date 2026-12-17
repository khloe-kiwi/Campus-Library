import type { Resource } from "../types/Resource";

interface Props {
  resource: Resource;
}

function ResourceCard({ resource }: Props) {
  return (
    <div className="resource-card">
      <h2>{resource.title}</h2>

      <p>
        <strong>Id:</strong> {resource.id}
      </p>

      <p>
        <strong>Author:</strong> {resource.author}
      </p>

      <p>
        <strong>Genre:</strong> {resource.genre}
      </p>

      <p>
        <strong>Availability:</strong> {resource.availability}
      </p>
    </div>
  );
}

export default ResourceCard;
