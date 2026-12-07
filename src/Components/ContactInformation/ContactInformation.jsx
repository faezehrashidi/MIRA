import style from "./ContactInformation.module.css";

const ContactInformation = () => {
  return (
    <>
      <section className={style.contactInformation}>
        <div className={style.contactInformationHeader}>
          <span>CONTACT DETAILS</span>
          <h2>We're Here to Help</h2>
          <p>Feel free to reach out to us. We'd love to hear from you.</p>
        </div>

        <div className={style.contactInformationCards}>
          <div className={style.contactCard}>
            <div className={style.contactCardIcon}>
              <svg viewBox="0 0 24 24" fill="none">
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M3 7L12 13L21 7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>Email Us</h3>
            <p>Have a question? Send us an email.</p>
            <a href="mailto:your-email@example.com">your-email@example.com</a>
          </div>

          <div className={style.contactCard}>
            <div className={style.contactCardIcon}>
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 3H5C3.9 3 3 3.9 3 5C3 13.8 10.2 21 19 21C20.1 21 21 20.1 21 19V17L16 14L13.5 16.5C10.9 15.3 8.7 13.1 7.5 10.5L10 8L7 3Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>Call Us</h3>
            <p>We're happy to assist you.</p>
            <a href="tel:+00000000000">+00 000 000 0000</a>
          </div>

          <div className={style.contactCard}>
            <div className={style.contactCardIcon}>
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M20 10C20 15 12 22 12 22S4 15 4 10A8 8 0 1 1 20 10Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <circle
                  cx="12"
                  cy="10"
                  r="2.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
            <h3>Our Location</h3>
            <p>Discover where we're based.</p>
            <span>Your Store Address</span>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactInformation;
