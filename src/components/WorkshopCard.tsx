import type { Workshop } from '../data/workshops';

type WorkshopCardProps = {
  workshop: Workshop;
};

function WorkshopCard({ workshop }: WorkshopCardProps) {
  return (
    <article className="card">
      <h3>{workshop.title}</h3>
      <p>{workshop.description}</p>
      <p><strong>Věková skupina:</strong> {workshop.ageGroup}</p>
      <p><strong>Délka:</strong> {workshop.duration}</p>
      <button className="btn-secondary" type="button">Více informací</button>
    </article>
  );
}

export default WorkshopCard;
