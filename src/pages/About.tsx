import SectionTitle from '../components/SectionTitle';

function About() {
  return (
    <section>
      <SectionTitle title="O klubu" subtitle="Příběh komunitního místa v Hřebči." />
      <p>
        Hřebíček vznikl jako malé místo pro setkávání, tvoření a podporu místních rodin.
        Už přibližně 15 let přináší do Hřebče prostor, kde se děti mohou učit, tvořit,
        hrát si a kde se rodiče mohou potkávat v přátelské komunitě.
      </p>

      <article className="card">
        <h3>Co je pro nás důležité</h3>
        <ul>
          <li>bezpečné a přátelské prostředí</li>
          <li>tvořivost a radost</li>
          <li>podpora dětí a rodin</li>
          <li>sousedská blízkost</li>
          <li>respekt a otevřenost</li>
        </ul>
      </article>
    </section>
  );
}

export default About;
