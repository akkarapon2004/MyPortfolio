import { useEffect, useState } from "react";
import style from "../assets/nav.module.css";
import { Link } from "react-scroll";

function NavBar() {
  const [status, setStatus] = useState(false);
  const [show, setShow] = useState(false);
  const [mail, setMail] = useState([]);
  const handleMail = () => {
    setStatus(false);
    if (show) {
      setShow(false);
    } else {
      setShow(true);
    }
  };
  useEffect(() => {
    // ฟังก์ชันนี้จะถูกสร้างแค่ "ครั้งเดียว"
    const addMessage = (item) => {
      setStatus(true);
      setMail((prevMail) => [...prevMail, item]);
      setShow(false);
    };

    // สั่งเริ่มจับเวลา 10 วินาที (10000 ms)
    const timer = setTimeout(() => addMessage("สวัสดีครับ"), 10000);
    const timer2 = setTimeout(
      () => addMessage("ขอบคุณ ที่เข้ามาชมครับ"),
      20000
    );

    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
    };
  }, []);
  return (
    <>
      <header>
        <nav className={style.nav}>
          <div className={style.home}>
            <Link to="section-home" spy={true} smooth={true} duration={500}>
              <img
                src="https://cdn-icons-png.flaticon.com/128/2549/2549900.png"
                alt=""
              />
            </Link>
            <div className={style.menu_home}>
              <p>Home</p>
            </div>
          </div>

          <div className={style.about}>
            <Link to="section-about" spy={true} smooth={true} duration={500}>
              <img
                src="https://cdn-icons-png.flaticon.com/128/10758/10758751.png"
                alt=""
              />
            </Link>
            <div className={style.menu_about}>
              <p>About</p>
            </div>
          </div>

          <div className={style.collection}>
            <Link
              to="section-collection"
              spy={true}
              smooth={true}
              duration={500}
            >
              <img
                src="https://cdn-icons-png.flaticon.com/128/10003/10003054.png"
                alt=""
              />
            </Link>
            <div className={style.menu_collection}>
              <p>Collection</p>
            </div>
          </div>

          <div className={style.contact}>
            <Link to="section-contact" spy={true} smooth={true} duration={500}>
              <img
                src="https://cdn-icons-png.flaticon.com/128/3095/3095583.png"
                alt=""
              />
            </Link>
            <div className={style.menu_contact}>
              <p>Contact</p>
            </div>
          </div>
          <span>
            {!status ? (
              <div>
                <div className={style.mail}>
                  <img
                    src="https://cdn-icons-png.flaticon.com/128/3602/3602123.png"
                    alt=""
                    onClick={handleMail}
                  />

                  <div
                    className={`${style.detail_mail} ${show ? style.show : ""}`}
                  >
                    <p className={style.title}>message</p>
                    {mail.map((item, i) => {
                      return (
                        <div className={style.message} key={i}>
                          <p className={style.p_small}>System</p>
                          <p className={style.p_big}>{item}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className={style.mail}>
                <img
                  src="https://cdn-icons-png.flaticon.com/128/1827/1827370.png"
                  alt=""
                  onClick={handleMail}
                />

                <div
                  className={`${style.detail_mail} ${show ? style.show : ""}`}
                ></div>
              </div>
            )}
          </span>
        </nav>
      </header>
    </>
  );
}

export default NavBar;
