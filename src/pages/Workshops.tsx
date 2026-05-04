import SectionTitle from '../components/SectionTitle';
import WorkshopCard from '../components/WorkshopCard';
import { workshops } from '../data/workshops';

function Workshops() {
  return (
    <section>
      <SectionTitle title="Workshopy" subtitle="Tvoříme společně s dětmi i rodiči." />
      <div className="grid grid-2">
        {workshops.map((workshop) => (
          <WorkshopCard key={workshop.title} workshop={workshop} />
        ))}
      </div>
    </section>
  );
}

export default Workshops;
