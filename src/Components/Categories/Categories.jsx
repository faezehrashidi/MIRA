import style from "./Categories.module.css";
const Categories = () => {
  return (
    <>
      <section className={style.categories}>
        <div className={style.icons}>
          <div className={style.icon}>
            <div className={style.logo}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9 3L5 5L2.8 9L6.5 11L8 8.5V21H16V8.5L17.5 11L21.2 9L19 5L15 3C14.3 4.2 13.2 5 12 5C10.8 5 9.7 4.2 9 3Z"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 3C9.7 4.2 10.8 5 12 5C13.2 5 14.3 4.2 15 3"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3>Clothing</h3>
          </div>
          <div className={style.icon}>
            <div className={style.logo}>
              {" "}
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 8H20L21 21H3L4 8Z"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 9V6C8 3.8 9.8 2 12 2C14.2 2 16 3.8 16 6V9"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M9 13H15"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h3>Bags</h3>
          </div>
          <div className={style.icon}>
            <div className={style.logo}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M29.1829 20C31.264 15.0536 36.3505 10.6667 39 8C40.1039 8.66667 44 10.6037 44 15C44 19 42.5455 22.1111 41 23L35.0127 27.1911C32.3672 29.0429 30.1414 31.4311 28.48 34.2001L25 40H4V36C6.42869 34.6667 13.8206 30.1333 17 28C24 32 27.5 24 29.1829 20Z"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M43 21V40"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>Shoes</h3>
          </div>
          <div className={style.icon}>
            <div className={style.logo}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7 3.5C8.4 3.5 9.5 4.6 9.5 6C9.5 7.4 8.4 8.5 7 8.5"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M7 8.5V11"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M7 11L5 14.5L7 19L9 14.5L7 11Z"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M17 3.5C15.6 3.5 14.5 4.6 14.5 6C14.5 7.4 15.6 8.5 17 8.5"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M17 8.5V11"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M17 11L15 14.5L17 19L19 14.5L17 11Z"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>Accessories</h3>
          </div>
          <div className={style.icon}>
            <div className={style.logo}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9 2.5H15L16 7H8L9 2.5Z"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <rect
                  x="5.5"
                  y="7"
                  width="13"
                  height="10"
                  rx="3"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <path
                  d="M8 17H16L15 21.5H9L8 17Z"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 9.5V12L14 13.5"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>Watches</h3>
          </div>
          <div className={style.icon}>
            <div className={style.logo}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.5 10L3.5 15.5C3.9 17.5 5.3 19 7.5 19H8C10.2 19 11.5 17.5 12 15.5L12.5 13.5C12.7 12.5 13.3 12.5 13.5 13.5L14 15.5C14.5 17.5 15.8 19 18 19H18.5C20.7 19 22.1 17.5 22.5 15.5L23.5 10"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  transform="translate(-1 0)"
                />
                <path
                  d="M2 10H9.5C11 10 12 11 12 12.5C12 11 13 10 14.5 10H22"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3>Sunglasses</h3>
          </div>
        </div>
      </section>
    </>
  );
};

export default Categories;
