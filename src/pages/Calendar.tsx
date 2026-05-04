import EventCard from '../components/EventCard';
import SectionTitle from '../components/SectionTitle';
import { upcomingEvents } from '../data/events';

function Calendar() {
  return (
    <section>
      <SectionTitle title="Kalendář akcí" subtitle="Nejbližší setkání a dílny v Hřebči." />
      {/* Future enhancement: this list can be connected to Google Calendar or a CMS. */}
      <div className="grid grid-1">
        {upcomingEvents.map((event) => (
          <EventCard key={`${event.date}-${event.title}`} event={event} />
        ))}
      </div>
    </section>
  );
}

export default Calendar;
