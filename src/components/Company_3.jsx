import './Company_3.css';

function Company_3({ scrollRefs, viewRefs }) {
  return (
    <>
      <div id="company3">
        <div className="cont5_center">
          <div
            id="cont5" /* 4번구역 */
            ref={(el) => {
              if (scrollRefs?.p4Ref) scrollRefs.p4Ref.current = el;
              if (viewRefs?.p4ViewRef) viewRefs.p4ViewRef(el);
            }}
          >
            <h1 className="main_title_5">Our Principles</h1>
            <p className="sub_title_5">우리의 원칙</p>
            <div className="cont5_box">
              <div
                className="box_section"
                data-aos="fade-down"
                data-aos-delay="0"
              >
                <div className="img_box">
                  <img
                    className="arrow_img"
                    src="img/arrow1.png"
                    alt="화살표 이미지 1"
                  />
                  <p className="inner_text">
                    시작 부터 끝 모든 과정을 올바르게.
                  </p>
                </div>
                <h3 className="outer_text">From Start</h3>
              </div>
              <div
                className="box_section"
                data-aos="fade-down"
                data-aos-delay="500"
              >
                <div className="img_box">
                  <img
                    className="arrow_img"
                    src="img/arrow2.png"
                    alt="화살표 이미지 2"
                  />
                  <p className="inner_text">지속가능한 선순환을 목표로.</p>
                </div>
                <h3 className="outer_text">To Return</h3>
              </div>
              <div
                className="box_section"
                data-aos="fade-down"
                data-aos-delay="1000"
              >
                <div className="img_box">
                  <img
                    className="arrow_img"
                    src="img/arrow3.png"
                    alt="화살표 이미지 3"
                  />
                  <p className="inner_text">
                    일상의 즐거움까지 담아내는 디자인.
                  </p>
                </div>
                <h3 className="outer_text">By Design</h3>
              </div>
            </div>
          </div>
          {/* -------------------------------------------------------------------------------------------------------- */}
          <div
            id="cont6" /* 5번구역 */
            ref={(el) => {
              if (scrollRefs?.p5Ref) scrollRefs.p5Ref.current = el;
              if (viewRefs?.p5ViewRef) viewRefs.p5ViewRef(el);
            }}
          >
            <p className="title_text">
              Green loop 는 지속가능한 선택이 누구에게나 쉽고 자연스럽게
              이어지는 세상을 지향합니다. <br />
              가족의 안전과 지구의 미래를 함께 고려하며, 성능까지 신뢰할 수 있는
              제품을 일상의 기준으로 만듭니다.
            </p>
            <div className="cont6_container">
              <div className="L_container_box">
                <picture className="imgBox">
                  <source
                    media="(max-width: 768px)"
                    srcSet="img/Principles_1_768.png"
                  />
                  <img src="img/Principles_1.png" alt="원칙 이미지1" />
                </picture>
                <div className="text_box">
                  <p className="main_text">Always Innovating</p>
                  <p className="sub_text">
                    Green Loop는 일회용 플라스틱에 의존하지 않는 새로운 방식을
                    고민하며, 재사용을 전제로 한 제품을 지속적으로 혁신해
                    나갑니다.
                  </p>
                </div>
              </div>

              <div className="R_container_box">
                <div className="text_box">
                  <p className="main_text">Clean Without Compromise</p>
                  <p className="sub_text">
                    환경을 위해 성능을 포기하지 않습니다. <br />
                    효과는 분명하면서도, 일상에 안전한 제품을 제공합니다.
                  </p>
                </div>
                <picture className="imgBox">
                  <source
                    media="(max-width: 768px)"
                    srcSet="img/Principles_2_768.png"
                  />
                  <img src="img/Principles_2.png" alt="원칙 이미지2" />
                </picture>
              </div>

              <div className="L_container_box">
                <picture className="imgBox">
                  <source
                    media="(max-width: 768px)"
                    srcSet="img/Principles_3_768.png"
                  />
                  <img src="img/Principles_3.png" alt="원칙 이미지3" />
                </picture>
                <div className="text_box">
                  <p className="main_text">No Harsh Chemicals</p>
                  <p className="sub_text">
                    강한 화학 성분을 배제하고, 식물 기반의 비독성 성분으로
                    깨끗한 포뮬러를 만듭니다.
                  </p>
                </div>
              </div>

              <div className="R_container_box">
                <div className="text_box">
                  <p className="main_text">
                    Sustainability Should Be <br />
                    Accessible
                  </p>
                  <p className="sub_text">
                    지속가능성은 모두의 선택이어야 합니다. <br />
                    Green loop는 포장 / 공급 / 가격 / 사용 모든 부분에서 친환경
                    선택이 자연스럽게 이어지도록 설계합니다.
                  </p>
                </div>
                <picture className="imgBox">
                  <source
                    media="(max-width: 768px)"
                    srcSet="img/Principles_4_768.png"
                  />
                  <img src="img/Principles_4.png" alt="원칙 이미지4" />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Company_3;
