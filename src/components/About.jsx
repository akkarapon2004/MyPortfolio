import { Element } from "react-scroll";
import { TypeAnimation } from "react-type-animation";
import style from "../assets/about.module.css";
import educational from "../data/educational";

function About() {
  return (
    <div className={style.big_container}>
      <div className={style.container}>
        <h1 className={style.h_title1}>การศึกษา</h1>
        <h1 className={style.h_title2}>ส่วนตัว</h1>
        <h1 className={style.h_title3}>เพิ่มเติม</h1>
        <div className={style.h_title4}>
          <h1>ความสามารถ</h1>
        </div>
        <div className={style.title}>
          <Element name="section-about">
            <TypeAnimation
              sequence={[
                // พิมพ์ข้อความแรก แล้วรอ 1 วินาที
                "About",
                1000,

                "เกี่ยวกับผม",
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
              repeat={Infinity}
            />
          </Element>
        </div>
        <div className={style.mix_content}>
          <div className={style.content_left}>
            {educational.map((item, i) => {
              return (
                <div key={i} className={style.content_left_in}>
                  <h1>{item.level}</h1>
                  <div>
                    <p className={style.left_in_left}>{item.place}</p>
                    <p className={style.left_in_right}>{item.when}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className={style.content_right}>
            <div className={style.content_right_top}>
              <div className={style.p1}>
                <p>
                  ชื่อ นายอัครพล กิตติภัทฑ์ ชื่อเล่น อาร์ม เกิดวันที่ 28 มีนาคม
                  2547 อายุ 21 ปี
                </p>
                <br />
                <br />
                <p>
                  ที่อยู่ปัจจุบัน 819 ม.1 ต.ระแงง อ.ศีขรภูมิ จ.สุรินทร์ 32110
                </p>
              </div>
            </div>
            <div className={style.content_right_bottom}>
              <p>
                ผมเริ่มสนใจการเขียนโค้ดตั้งแต่ช่วงปี 1 โดยเริ่มจากภาษา PHP
                ต่อมาก็ได้ต่ยอด โดยการศึกษาด้วยตัวเองมาเรื่อยๆ ทั้ง CSS, JS
                และรวมถึงภาษา Dart
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className={style.skill_container}>
        <div className={style.skill_con_left}>
          <div className={style.skill_detail}>
            <img
              src="https://cdn-icons-png.flaticon.com/128/15484/15484259.png"
              alt=""
            />
            <div className={style.skill_content}>
              <h1>JavaScript</h1>
              <div className={style.skill_content_star}>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
              </div>
            </div>
          </div>
          <div className={style.skill_detail}>
            <img
              src="https://cdn-icons-png.flaticon.com/128/732/732190.png"
              alt=""
            />
            <div className={style.skill_content}>
              <h1>Css</h1>
              <div className={style.skill_content_star}>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
              </div>
            </div>
          </div>
          <div className={style.skill_detail}>
            <img
              src="https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/dart-programming-language-icon.png"
              alt=""
            />
            <div className={style.skill_content}>
              <h1>Dart</h1>
              <div className={style.skill_content_star}>
                <p style={{ color: "gold" }}>✦</p>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
              </div>
            </div>
          </div>
        </div>
        <div className={style.skill_con_center}>
          <div className={style.skill_detail}>
            <img
              src="data:image/png;base64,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"
              alt=""
            />
            <div className={style.skill_content}>
              <h1>MongoDB</h1>
              <div className={style.skill_content_star}>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
              </div>
            </div>
          </div>
          <div className={style.skill_detail}>
            <img
              src="data:image/png;base64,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"
              alt=""
            />
            <div className={style.skill_content}>
              <h1>MySql</h1>
              <div className={style.skill_content_star}>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
              </div>
            </div>
          </div>
        </div>
        <div className={style.skill_con_right}>
          <div className={style.skill_detail}>
            <img
              src="data:image/png;base64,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"
              alt=""
            />
            <div className={style.skill_content}>
              <h1>React js</h1>
              <div className={style.skill_content_star}>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
              </div>
            </div>
          </div>
          <div className={style.skill_detail}>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkdeKA0lb-c_MgDRWjHHYgxTlAQQ3NhjOO4g&s"
              alt=""
            />
            <div className={style.skill_content}>
              <h1>Expres js</h1>
              <div className={style.skill_content_star}>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
              </div>
            </div>
          </div>
          <div className={style.skill_detail}>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn-oPr-onUJcXBEJmKzhv_zWHtJqw8kE-Lnw&s"
              alt=""
            />
            <div className={style.skill_content}>
              <h1>Figma</h1>
              <div className={style.skill_content_star}>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
                <p>✦</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
