import { Element } from "react-scroll";
import { TypeAnimation } from "react-type-animation";
import style from "../assets/collection.module.css";

function Collection() {
  return (
    <div className={style.main_container}>
      <div className={style.title}>
        <Element name="section-collection">
          <TypeAnimation
            sequence={[
              // พิมพ์ข้อความแรก แล้วรอ 1 วินาที
              "Collecttion",
              1000,

              "ผลงาน",
              1000,
            ]}
            wrapper="h1"
            speed={50}
            style={{
              fontSize: "3em",
              display: "inline-block",
              minHeight: "1.5em",
              verticalAlign: "middle",
              margin: "0",
              userSelect: "none",
              cursor: "default",
            }}
            repeat={Infinity}
          />
        </Element>
      </div>
      <div className={style.collection_content}></div>
    </div>
  );
}

export default Collection;
