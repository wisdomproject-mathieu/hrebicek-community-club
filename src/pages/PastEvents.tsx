import SectionTitle from '../components/SectionTitle';
import { pastEvents } from '../data/events';

function PastEvents() {
  return (
    <section>
      <SectionTitle title="Proběhlé akce" subtitle="Malé vzpomínky na společné chvíle." />
      <div className="grid grid-2">
        {pastEvents.map((event) => (
          <article className="card" key={`${event.title}-${event.date}`}>
            <div className="image-placeholder">Místo pro fotografii</div>
            <h3>{event.title}</h3>
            <p>{event.memory}</p>
            <p className="muted">{event.date}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default PastEvents;
