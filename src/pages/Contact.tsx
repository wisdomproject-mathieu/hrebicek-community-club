import SectionTitle from '../components/SectionTitle';

function Contact() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.alert('Děkujeme, formulář bude brzy aktivní.');
  };

  return (
    <section>
      <SectionTitle title="Kontakt" subtitle="Rádi se s vámi spojíme." />
      <article className="card">
        <p><strong>Hřebíček:</strong> Hřebeč</p>
        <p><strong>Email:</strong> info@hrebicek.cz</p>
        <p><strong>Telefon:</strong> doplnit</p>
        <p><strong>Facebook / Instagram:</strong> doplnit</p>
      </article>

      <form className="card form" onSubmit={handleSubmit}>
        <label htmlFor="name">Jméno</label>
        <input id="name" name="name" type="text" required />

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required />

        <label htmlFor="message">Zpráva</label>
        <textarea id="message" name="message" rows={5} required />

        <button className="btn-primary" type="submit">Odeslat zprávu</button>
      </form>
    </section>
  );
}

export default Contact;
