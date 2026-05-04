import type { EventItem } from '../data/events';

type EventCardProps = {
  event: EventItem;
};

function EventCard({ event }: EventCardProps) {
  return (
    <article className="card">
      <p className="muted">{event.date} | {event.time}</p>
      <h3>{event.title}</h3>
      <p>{event.description}</p>
      <p><strong>Místo:</strong> {event.location}</p>
      <p><strong>Registrace:</strong> {event.registrationStatus}</p>
    </article>
  );
}

export default EventCard;
