import './Company_1.css';

function Company_1({ scrollRefs, viewRefs }) {
  return (
    <>
      <div className="cont1_center">
        <div
          id="cont1" /* 1번구역 */
          ref={(el) => {
            if (scrollRefs?.p1Ref) scrollRefs.p1Ref.current = el;
            if (viewRefs?.p1ViewRef) viewRefs.p1ViewRef(el);
          }}
        >
          <h1 className="main_title_1">CEO Greeting</h1>
          <div className="cont1_box">
            <div className="cont1_text_box">
              <h2>
                Be Green, <br />
                Be Sustainable.
              </h2>
              <p>
                고객이 매일 사용하는 생활용품 속에서 건강과 환경을 동시에 지킬
                수 있도록 안전하고 신뢰할 수 있는 친환경 제품을 제공하기 위해
                노력합니다. <br />
                일상의 필수품들을 친환경적으로 재설계하는 과정을 통해 지구와
                미래 세대를 위한 보다 더 나은 가치와 미래를 만들어 가고자
                합니다. <br />
                사용 목적에 따라 세분화된 커스터마이징 생활용품을 출시하고
                있으며, 플라스틱 프리 및 생분해 기술을 적극 활용하여 고기능성
                친환경 홈케어 제품을 개발하고 있습니다. <br />
                글로벌 친환경 시장 진출과 확장을 통해 전 세계의 혁신적인 지속
                가능 브랜드를 발굴하고, 그린루프의 강력한 유통망을 활용하여 자체
                브랜드와 친환경 생활용품을 수출하며 글로벌 시장의 지속 가능한
                변화를 선도하고 있습니다. <br />
                앞으로 더욱 다양한 글로벌 시장에 진출하여 그린루프의 고품질
                친환경 제품으로 더 많은 고객에게 건강한 일상을 선사하겠습니다.
              </p>
              <span>대표이사 Lukas Weber</span>
              <img className="sign_img" src="img/sign.svg" alt="사인 이미지" />
            </div>
            <img className="box_img" src="img/box_img.png" alt="박스 이미지" />
          </div>
        </div>
        {/*-----------------------------------------------------------------------------------------------------------------------*/}
        <div
          id="cont2" /* 2번구역 */
          ref={(el) => {
            if (scrollRefs?.p2Ref) scrollRefs.p2Ref.current = el;
            if (viewRefs?.p2ViewRef) viewRefs.p2ViewRef(el);
          }}
        >
          <h1 className="main_title_2">Vision</h1>
          <h3>비전 및 핵심 가치</h3>
          <p className="Vision_text">
            그린루프는 일상 속 작은 선택이 지구와 지역사회, <br />
            그리고 미래 세대에까지 의미 있는 변화를 만들어낸다고 믿습니다.
            <br />
            우리는 비즈니스가 성장을 넘어, 공공의 선(collective good)을 실현하는
            <br />
            역할을 해야 한다는 신념으로 지속가능한 가치를 만들어갑니다.
          </p>
          <div className="con2_imgBox">
            <img
              className="Vision_small Vision_img"
              src="img/Vision_small.png"
              alt="small img"
            />
            <img
              className="Vision_big Vision_img"
              src="img/Vision_big.png"
              alt="small img"
            />
            <img
              className="Vision_1 Vision_img"
              data-aos="fade-up"
              data-aos-delay="200"
              src="img/Vision_1.png"
              alt="img 1"
            />
            <img
              className="Vision_2 Vision_img"
              data-aos="fade-up-right"
              data-aos-delay="400"
              src="img/Vision_2.png"
              alt="img 2"
            />
            <img
              className="Vision_3 Vision_img"
              data-aos="fade-down-right"
              data-aos-delay="600"
              src="img/Vision_3.png"
              alt="img 3"
            />
            <img
              className="Vision_4 Vision_img"
              data-aos="fade-down"
              data-aos-delay="800"
              src="img/Vision_4.png"
              alt="img 4"
            />
          </div>
          {/* <img
            className="Vision_img"
            src="img/cont3.png"
            alt="핵심가치 이미지"
          /> */}
        </div>
      </div>
    </>
  );
}

export default Company_1;
