import './Company_2.css';

function Company_2({ scrollRefs, viewRefs }) {
  return (
    <>
      <div
        id="cont3" /* 3번구역 */
        ref={(el) => {
          if (scrollRefs?.p3Ref) scrollRefs.p3Ref.current = el;
          if (viewRefs?.p3ViewRef) viewRefs.p3ViewRef(el);
        }}
      >
        <div className="cont3_center">
          <div className="cont3_box">
            <p className="sub_title_3"> 순환을 생각하는 브랜드</p>
            <h1 className="main_title_3">Designed for the Loop</h1>
            <p className="text_3">
              Green Loop는 제품이 만들어진 이후의 과정까지 중요하게 생각합니다.
              <br />
              필요한 만큼만 생산하고, 오래 사용할 수 있도록 설계하며, <br />
              사용 경험이 다시 다음 선택으로 이어지도록 합니다. <br />
              우리는 제품을 통해 ‘소비 → 사용 → 지속’으로 이어지는 건강한 흐름을
              만들어갑니다.
            </p>
            <img
              className="round_text_img"
              src="img/round text_img.png"
              alt="배경 이미지"
            />
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------------------------- */}
      <div id="cont4">
        <div className="cont4_center">
          <div className="cont4_box">
            <p className="sub_title_4">우리가 지향하는 방향</p>
            <h1 className="main_title_4">Our Direction</h1>
            <p className="text_4">
              Green Loop의 목표는 더 많은 제품을 만드는 것이 아닙니다. <br />
              더 나은 선택이 반복되는 기준을 만드는 것입니다. <br />
              환경을 고려한 제품을 고민하는 사람들에게 신뢰할 수 있는 선택지를
              제안하고 <br />
              지속 가능한 소비 문화를 함께 만들어갑니다.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Company_2;
