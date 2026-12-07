import style from "./Accordion.module.css";

const Accordion = () => {
  return (
    <>
      <section className={style.Accordion}>
        <div className={style.accordion}>
          <details className={style.accordionItem} name="accordionExample">
            <summary className={style.accordionHeader}>
              How can I place an order?
              <svg
                className={style.accordionIcon}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m2 5 6 6 6-6" />
              </svg>
            </summary>
            <div className={style.accordionBody}>
              Browse our collection, choose your favorite pieces, and add them
              to your shopping bag. Follow the checkout steps to complete your
              order.
            </div>
          </details>

          <details className={style.accordionItem} name="accordionExample">
            <summary className={style.accordionHeader}>
              What payment methods do you accept?
              <svg
                className={style.accordionIcon}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m2 5 6 6 6-6" />
              </svg>
            </summary>
            <div className={style.accordionBody}>
              We accept major credit and debit cards, along with other payment
              methods available at checkout.
            </div>
          </details>

          <details className={style.accordionItem} name="accordionExample">
            <summary className={style.accordionHeader}>
              How long does shipping take?
              <svg
                className={style.accordionIcon}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m2 5 6 6 6-6" />
              </svg>
            </summary>
            <div className={style.accordionBody}>
              Delivery times depend on your location and the shipping method
              selected during checkout.
            </div>
          </details>

          <details className={style.accordionItem} name="accordionExample">
            <summary className={style.accordionHeader}>
              Can I return or exchange an item?
              <svg
                className={style.accordionIcon}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m2 5 6 6 6-6" />
              </svg>
            </summary>
            <div className={style.accordionBody}>
              Eligible items can be returned or exchanged according to our
              return and exchange policy.
            </div>
          </details>

          <details className={style.accordionItem} name="accordionExample">
            <summary className={style.accordionHeader}>
              How can I track my order?
              <svg
                className={style.accordionIcon}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m2 5 6 6 6-6" />
              </svg>
            </summary>
            <div className={style.accordionBody}>
              Once your order has been shipped, you will receive tracking
              information to follow your delivery.
            </div>
          </details>

          <details className={style.accordionItem} name="accordionExample">
            <summary className={style.accordionHeader}>
              How can I contact customer support?
              <svg
                className={style.accordionIcon}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m2 5 6 6 6-6" />
              </svg>
            </summary>
            <div className={style.accordionBody}>
              You can reach our support team through the Contact Us section on
              our website.
            </div>
          </details>
        </div>
      </section>
    </>
  );
};

export default Accordion;
