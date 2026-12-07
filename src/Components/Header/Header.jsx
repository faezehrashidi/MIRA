import { Link } from "react-router-dom";
import mira from "../../assets/Image/Logo/Mira Fashion Boutique Logo.png";
import style from "./Header.module.css";
import { useState } from "react";
const Header = () => {
  const [openMenu, setOpenMenu] = useState(false);
  return (
    <>
      <header className={style.mobtab}>
        <button
          className={style.menuButton}
          onClick={() => setOpenMenu((prev) => !prev)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            height="40px"
            width="40px"
            fill="#492A2B"
          >
            <path d="M3,18V16H21v2H3Zm0-5V11H21v2H3ZM3,8V6H21V8H3Z" />
          </svg>
        </button>
        {openMenu && (
          <div className={style.menu}>
            <button
              className={style.closebtn}
              onClick={() => setOpenMenu(false)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                height="32px"
                width="32px"
                fill="#492A2B"
              >
                <path d="M6.4,19L5,17.6L10.6,12L5,6.4L6.4,5L12,10.6L17.6,5L19,6.4L13.4,12L19,17.6L17.6,19L12,13.4L6.4,19Z" />
              </svg>
            </button>
            <ul>
              <li>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  height="24px"
                  width="24px"
                  fill="#492A2B"
                >
                  <path d="M6,19H9V13h6v6h3V10L12,5.5L6,10v9ZM4,21V9l8-6l8,6V21H13V15H11v6H4Zm8-8.75Z" />
                </svg>
                <Link to="/" onClick={() => setIsOpen(false)}>
                  Home
                </Link>
              </li>
              <li>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  height="24px"
                  width="24px"
                  fill="#492A2B"
                >
                  <path d="M6,22q-0.82,0-1.41-0.59T4,20V8Q4,7.18 4.59,6.59T6,6H8Q8,4.35 9.18,3.17T12,2t2.83,1.17T16,6h2q0.82,0 1.41,0.59Q20,7.18 20,8V20q0,0.82-0.59,1.41T18,22H6Zm0-2H18V8H16v2q0,0.42-0.29,0.71T15,11t-0.71-0.29Q14,10.43 14,10V8H10v2q0,0.42-0.29,0.71T9,11q-0.42,0-0.71-0.29Q8,10.43 8,10V8H6V20ZM10,6h4q0-0.82-0.59-1.41T12,4T10.59,4.59Q10,5.18 10,6ZM6,20V8V20Z" />
                </svg>
                <Link to="/shop" onClick={() => setIsOpen(false)}>
                  Shop
                </Link>
              </li>
              <li>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  height="24px"
                  width="24px"
                  fill="#492A2B"
                >
                  <path d="M9,14H19L15.55,9.5l-2.3,3l-1.55-2L9,14ZM8,18q-0.82,0-1.41-0.59T6,16V4Q6,3.17 6.59,2.59T8,2H20q0.83,0 1.41,0.59T22,4V16q0,0.82-0.59,1.41T20,18H8Zm0-2H20V4H8V16ZM4,22q-0.82,0-1.41-0.59T2,20V6H4V20H18v2H4ZM8,4V16V4Z" />
                </svg>
                <Link to="/collections" onClick={() => setIsOpen(false)}>
                  Collections
                </Link>
              </li>
              <li>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  height="24px"
                  width="24px"
                  fill="#492A2B"
                >
                  <path d="M15.09,19.16Q14,18.08 14,16.5t1.09-2.66t2.66-1.09t2.66,1.09q1.09,1.09 1.09,2.66t-1.09,2.66t-2.66,1.09q-1.57,0-2.66-1.09Zm3.9-1.43q0.51-0.51 0.51-1.24q0-0.72-0.51-1.24t-1.24-0.51q-0.72,0-1.24,0.51Q16,15.78 16,16.5t0.51,1.24q0.51,0.51 1.24,0.51q0.73,0 1.24-0.51ZM4,17.5v-2h8v2H4ZM3.59,10.16Q2.5,9.07 2.5,7.5T3.59,4.84T6.25,3.75T8.91,4.84Q10,5.93 10,7.5T8.91,10.16q-1.09,1.09-2.66,1.09T3.59,10.16Zm3.9-1.43Q8,8.23 8,7.5Q8,6.77 7.49,6.26T6.25,5.75T5.01,6.26T4.5,7.5T5.01,8.74T6.25,9.25T7.49,8.74ZM12,8.5v-2h8v2H12Zm5.75,8Zm-11.5-9Z" />
                </svg>
                <Link to="/about" onClick={() => setIsOpen(false)}>
                  About
                </Link>
              </li>
              <li>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  height="24px"
                  width="24px"
                  fill="#492A2B"
                >
                  <path d="M12,14q0.83,0 1.41-0.59T14,12t-0.59-1.41T12,10t-1.41,0.59Q10,11.18 10,12t0.59,1.41T12,14ZM8,18h8V17.43q0-0.6-0.32-1.1t-0.9-0.75q-0.65-0.28-1.34-0.42T12,15t-1.44,0.15T9.23,15.58q-0.57,0.25-0.9,0.75T8,17.43V18Zm10,4H6q-0.82,0-1.41-0.59T4,20V4Q4,3.17 4.59,2.59T6,2h8l6,6V20q0,0.82-0.59,1.41T18,22Zm0-2V8.85L13.15,4H6V20H18ZM6,20V4V8.85V20Z" />
                </svg>
                <Link to="/contact" onClick={() => setIsOpen(false)}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        )}
        <div className={style.logo}>
          <img src={mira} alt="logo" />
        </div>
        <div className={style.icons}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            height="24px"
            width="24px"
            fill="#492A2B"
          >
            <path d="M19.6,21l-6.3-6.3q-0.75,0.6-1.72,0.95T9.5,16q-2.72,0-4.61-1.89Q3,12.23 3,9.5Q3,6.77 4.89,4.89T9.5,3t4.61,1.89T16,9.5q0,1.1-0.35,2.07T14.7,13.3L21,19.6L19.6,21ZM9.5,14q1.88,0 3.19-1.31T14,9.5T12.69,6.31T9.5,5T6.31,6.31T5,9.5t1.31,3.19T9.5,14Z" />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            height="24px"
            width="24px"
            fill="#492A2B"
          >
            <path d="M12,21l-1.45-1.3q-2.53-2.27-4.18-3.92q-1.65-1.65-2.63-2.96Q2.78,11.5 2.39,10.4T2,8.15Q2,5.8 3.58,4.22T7.5,2.65q1.3,0 2.48,0.55T12,4.75q0.85-1 2.03-1.55T16.5,2.65q2.35,0 3.93,1.57T22,8.15q0,1.15-0.39,2.25t-1.36,2.41q-0.97,1.31-2.63,2.96q-1.65,1.65-4.17,3.92L12,21Zm0-2.7q2.4-2.15 3.95-3.69t2.45-2.67t1.25-2.03Q20,9.02 20,8.15q0-1.5-1-2.5t-2.5-1q-1.17,0-2.17,0.66q-1,0.66-1.38,1.69h-1.9Q10.68,5.97 9.68,5.31T7.5,4.65q-1.5,0-2.5,1T4,8.15Q4,9.02 4.35,9.91T5.6,11.94t2.45,2.67T12,18.3Zm0-6.83Z" />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            height="24px"
            width="24px"
            fill="#492A2B"
          >
            <path d="M9.18,10.83Q8,9.65 8,8T9.18,5.18T12,4t2.83,1.18T16,8t-1.17,2.82T12,12T9.18,10.83ZM4,20V17.2q0-0.85 0.44-1.56q0.44-0.71 1.16-1.09q1.55-0.78 3.15-1.16T12,13t3.25,0.39t3.15,1.16q0.72,0.38 1.16,1.09T20,17.2V20H4Zm2-2H18V17.2q0-0.27-0.14-0.5q-0.14-0.22-0.36-0.35q-1.35-0.68-2.72-1.01T12,15T9.23,15.34T6.5,16.35Q6.28,16.48 6.14,16.7Q6,16.93 6,17.2V18Zm7.41-8.59Q14,8.82 14,8T13.41,6.59T12,6T10.59,6.59Q10,7.18 10,8t0.59,1.41T12,10t1.41-0.59ZM12,8Zm0,10Z" />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            height="24px"
            width="24px"
            fill="#492A2B"
          >
            <path d="M5,22q-0.83,0-1.41-0.59T3,20V8Q3,7.18 3.59,6.59T5,6H7Q7,3.92 8.46,2.46T12,1t3.54,1.46T17,6h2q0.83,0 1.41,0.59Q21,7.18 21,8V20q0,0.82-0.59,1.41T19,22H5Zm0-2H19V8H5V20Zm10.54-7.46Q17,11.08 17,9H15q0,1.25-0.88,2.13T12,12T9.88,11.13T9,9H7q0,2.07 1.46,3.54T12,14t3.54-1.46ZM9,6h6q0-1.25-0.88-2.13T12,3T9.88,3.88T9,6ZM5,20V8V20Z" />
          </svg>
        </div>
      </header>
      <header className={style.desktop}>
        <div className={style.logo}>
          <img src={mira} alt="logo" />
        </div>
        <div className={style.menu}>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/shop">Shop</Link>
            </li>
            <li>
              <Link to="/collections">Collections</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div className={style.icons}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            height="24px"
            width="24px"
            fill="#492A2B"
          >
            <path d="M19.6,21l-6.3-6.3q-0.75,0.6-1.72,0.95T9.5,16q-2.72,0-4.61-1.89Q3,12.23 3,9.5Q3,6.77 4.89,4.89T9.5,3t4.61,1.89T16,9.5q0,1.1-0.35,2.07T14.7,13.3L21,19.6L19.6,21ZM9.5,14q1.88,0 3.19-1.31T14,9.5T12.69,6.31T9.5,5T6.31,6.31T5,9.5t1.31,3.19T9.5,14Z" />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            height="24px"
            width="24px"
            fill="#492A2B"
          >
            <path d="M12,21l-1.45-1.3q-2.53-2.27-4.18-3.92q-1.65-1.65-2.63-2.96Q2.78,11.5 2.39,10.4T2,8.15Q2,5.8 3.58,4.22T7.5,2.65q1.3,0 2.48,0.55T12,4.75q0.85-1 2.03-1.55T16.5,2.65q2.35,0 3.93,1.57T22,8.15q0,1.15-0.39,2.25t-1.36,2.41q-0.97,1.31-2.63,2.96q-1.65,1.65-4.17,3.92L12,21Zm0-2.7q2.4-2.15 3.95-3.69t2.45-2.67t1.25-2.03Q20,9.02 20,8.15q0-1.5-1-2.5t-2.5-1q-1.17,0-2.17,0.66q-1,0.66-1.38,1.69h-1.9Q10.68,5.97 9.68,5.31T7.5,4.65q-1.5,0-2.5,1T4,8.15Q4,9.02 4.35,9.91T5.6,11.94t2.45,2.67T12,18.3Zm0-6.83Z" />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            height="24px"
            width="24px"
            fill="#492A2B"
          >
            <path d="M9.18,10.83Q8,9.65 8,8T9.18,5.18T12,4t2.83,1.18T16,8t-1.17,2.82T12,12T9.18,10.83ZM4,20V17.2q0-0.85 0.44-1.56q0.44-0.71 1.16-1.09q1.55-0.78 3.15-1.16T12,13t3.25,0.39t3.15,1.16q0.72,0.38 1.16,1.09T20,17.2V20H4Zm2-2H18V17.2q0-0.27-0.14-0.5q-0.14-0.22-0.36-0.35q-1.35-0.68-2.72-1.01T12,15T9.23,15.34T6.5,16.35Q6.28,16.48 6.14,16.7Q6,16.93 6,17.2V18Zm7.41-8.59Q14,8.82 14,8T13.41,6.59T12,6T10.59,6.59Q10,7.18 10,8t0.59,1.41T12,10t1.41-0.59ZM12,8Zm0,10Z" />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            height="24px"
            width="24px"
            fill="#492A2B"
          >
            <path d="M5,22q-0.83,0-1.41-0.59T3,20V8Q3,7.18 3.59,6.59T5,6H7Q7,3.92 8.46,2.46T12,1t3.54,1.46T17,6h2q0.83,0 1.41,0.59Q21,7.18 21,8V20q0,0.82-0.59,1.41T19,22H5Zm0-2H19V8H5V20Zm10.54-7.46Q17,11.08 17,9H15q0,1.25-0.88,2.13T12,12T9.88,11.13T9,9H7q0,2.07 1.46,3.54T12,14t3.54-1.46ZM9,6h6q0-1.25-0.88-2.13T12,3T9.88,3.88T9,6ZM5,20V8V20Z" />
          </svg>
        </div>
      </header>
    </>
  );
};

export default Header;
