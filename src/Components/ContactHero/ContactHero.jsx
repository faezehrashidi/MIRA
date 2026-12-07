import style from "./ContactHero.module.css";
const ContactHero = () => {
  return (
    <>
      <section className={style.contactHero}>
        <div className={style.contactHeroContent}>
          <span>GET IN TOUCH</span>

          <h1>We'd Love to Hear From You</h1>

          <p>
            Have a question or need assistance? We're here to help. Feel free to
            reach out to us.
          </p>
        </div>
      </section>
    </>
  );
};

export default ContactHero;
