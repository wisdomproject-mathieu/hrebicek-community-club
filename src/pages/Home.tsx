import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';

function Home() {
  return (
    <section>
      <SectionTitle
        title="Hřebíček - komunitní klub v Hřebči"
        subtitle="Místo pro děti, rodiče, tvoření, hudbu a sousedská setkání."
      />
      <p>
        Hřebíček už více než 15 let propojuje děti, rodiče a místní komunitu v Hřebči.
        Pořádáme tvořivé dílny, hudební setkání, vzdělávací aktivity a rodinné akce v
        přátelské atmosféře.
      </p>

      <div className="hero-images">
        {/* Real photos can be maintained in public/images/community-workshop.jpg */}
        <img src="/images/community-workshop.jpg" alt="Tvoření v komunitním klubu" />
        {/* Real photos can be maintained in public/images/music-session.jpg */}
        <img src="/images/music-session.jpg" alt="Společná aktivita v klubovně" />
        {/* Real photos can be maintained in public/images/children-activity.jpg */}
        <img src="/images/children-activity.jpg" alt="Aktivity pro děti" />
      </div>

      <div className="grid grid-3">
        <article className="card"><h3>Tvořivé dílny</h3></article>
        <article className="card"><h3>Akce pro děti a rodiny</h3></article>
        <article className="card"><h3>Hudba a komunitní setkání</h3></article>
      </div>

      <Link className="btn-primary" to="/kalendar-akci">
        Podívat se na nejbližší akce
      </Link>
    </section>
  );
}

export default Home;
