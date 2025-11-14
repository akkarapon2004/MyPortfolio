import { Element } from "react-scroll";
import { TypeAnimation } from "react-type-animation";
import style from "../assets/home.module.css";
function Home() {
  return (
    <div className={style.home_container}>
      <Element name="section-home">
        <div className={style.img_profile}>
          <img
            src="https://img.freepik.com/premium-vector/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3407.jpg?w=360"
            alt=""
          />
        </div>
      </Element>
      <TypeAnimation
        sequence={[
          // พิมพ์ข้อความแรก แล้วรอ 1 วินาที
          "อัครพล กิตติภัทฑ์",
          3000,

          "Akkarapon Kittipat",
          3000,
        ]}
        wrapper="h1" // ใชแท็ก h1 (หรือ span, div, p)
        speed={50} // ความเร็วในการพิมพ์ (ms)
        style={{
          fontSize: "4em",
          display: "inline-block",
          minHeight: "1.5em",
          verticalAlign: "middle",
          margin: "0",
          userSelect: "none",
          cursor: "default",
        }}
        repeat={Infinity} // ให้วนซ้ำไม่รู้จบ
      />
      <div className={style.nickname_text}>
        <p>(อาร์ม)</p>
      </div>
      <div className={style.text}>
        <p>
          “ความรักในเทคโนโลยีและการเขียนโค้ดทำให้ผมไม่หยุดที่จะเรียนรู้และสร้างสรรค์สิ่งใหม่
          ๆ จนมาถึงวันนี้”
        </p>
      </div>
    </div>
  );
}

export default Home;
