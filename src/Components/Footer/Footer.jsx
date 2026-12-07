import style from "./Footer.module.css";
const Footer = () => {
  return (
    <>
      <footer className={style.footer}>
        <div className={style.footerContent}>
          <div className={style.footerBrand}>
            <h2>MIRA</h2>
            <p>Timeless style, effortless elegance.</p>
          </div>
          <div className={style.footerLinks}>
            <h3>QUICK LINKS</h3>
            <ul>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/shop">Shop</a>
              </li>
              <li>
                <a href="/new-arrivals">New Arrivals</a>
              </li>
              <li>
                <a href="/best-sellers">Best Sellers</a>
              </li>
            </ul>
          </div>
          <div className={style.footerLinks}>
            <h3>CUSTOMER CARE</h3>
            <ul>
              <li>
                <a href="/contact">Contact Us</a>
              </li>
              <li>
                <a href="/faq">FAQs</a>
              </li>
              <li>
                <a href="/shipping">Shipping</a>
              </li>
              <li>
                <a href="/returns">Returns</a>
              </li>
            </ul>
          </div>
          <div className={style.footerSocial}>
            <h3>FOLLOW US</h3>
            <div className={style.socialIcons}>
              <a href="#" aria-label="Instagram">
                Instagram
              </a>
              <a href="#" aria-label="Facebook">
                Facebook
              </a>
              <a href="#" aria-label="Pinterest">
                Pinterest
              </a>
            </div>
          </div>
        </div>
        <div className={style.footerBottom}>
          <p>© 2026 MIRA. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
