import { Element } from "react-scroll";
import { TypeAnimation } from "react-type-animation";
import style from "../assets/contact.module.css";

function Contact() {
  return (
    <div className={style.div_main}>
      <div className={style.ss}>
        <Element name="section-contact">
          <TypeAnimation
            sequence={[
              // พิมพ์ข้อความแรก แล้วรอ 1 วินาที
              "Contact",
              1000,

              "ช่องทางการติดต่อ",
              1000,
            ]}
            wrapper="h1" // ใชแท็ก h1 (หรือ span, div, p)
            speed={50} // ความเร็วในการพิมพ์ (ms)
            style={{
              fontSize: "3em",
              display: "inline-block",
              minHeight: "1.5em",
              verticalAlign: "middle",
              margin: "0",
              userSelect: "none",
              cursor: "default",
            }}
            repeat={Infinity} // ให้วนซ้ำไม่รู้จบ
          />
        </Element>
      </div>
      <div className={style.contact_container}>
        <div className={style.slide}>
          <a href="https://www.facebook.com/akkarapon.kittipat/">
            <img
              src="https://cdn-icons-png.flaticon.com/128/5968/5968764.png"
              alt=""
            />
          </a>
          <a href="https://www.instagram.com/zee_zero0/">
            <img
              src="https://cdn-icons-png.flaticon.com/128/15707/15707749.png"
              alt=""
            />
          </a>
          <a href="">
            <img
              src="https://cdn-icons-png.flaticon.com/128/3670/3670089.png"
              alt=""
            />
          </a>
          <a href="">
            <img
              src="https://cdn-icons-png.flaticon.com/128/15047/15047587.png"
              alt=""
            />
          </a>

          <a
            href="https://www.facebook.com/akkarapon.kittipat/"
            aria-hidden="true"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/128/5968/5968764.png"
              alt=""
            />
          </a>
          <a href="https://www.instagram.com/zee_zero0/" aria-hidden="true">
            <img
              src="https://cdn-icons-png.flaticon.com/128/15707/15707749.png"
              alt=""
            />
          </a>
          <a href="" aria-hidden="true">
            <img
              src="https://cdn-icons-png.flaticon.com/128/3670/3670089.png"
              alt=""
            />
          </a>
          <a href="" aria-hidden="true">
            <img
              src="https://cdn-icons-png.flaticon.com/128/15047/15047587.png"
              alt=""
            />
          </a>
        </div>
      </div>
    </div>
  );
}

export default Contact;
