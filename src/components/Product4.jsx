import './Product4.css';

function Product4({ scrollRef, viewRef }) {
  return (
    <>
      <div
        className="Product4" /* 4번구역 */
        ref={(el) => {
          if (scrollRef) scrollRef.current = el;
          if (viewRef) viewRef(el);
        }}
      >
        <div className="center">
          <div className="pickup_ment">
            <img className="left-1" src="img/left-1.png"></img>
            <p>
              그냥 버리면 쓰레기지만, 돌려주시면 다시 <span>'그린루프</span>가
              됩니다.
            </p>
            <img className="right-1" src="img/right-1.png"></img>
          </div>
          <div className="route_set">
            <div className="route_1 route_left">
              <img src="img/route1.png"></img>
              <p className="route_bar"></p>
              <div className="content">
                <p className="route_title">
                  마지막 한방울까지
                  <br />
                  깨끗하게
                </p>
                <p className="route_text">
                  사용한 용기는 물로 가볍게 헹구어 비워주세요.
                  <br />
                  그린루프의 용기는 단일 재질로 제작되어,
                  <br />
                  번거로운 라벨 제거나 분리가 필요 없습니다.
                </p>
              </div>
            </div>
            <div className="route_2 route_right">
              <div className="content">
                <p className="route_title">
                  문 앞의 간편한
                  <br />
                  친환경 실천
                </p>
                <p className="route_text">
                  앱이나 웹을 통해 '수거 신청'을 누른 뒤,
                  <br />
                  용기를 상자에 담아 문 앞에 놓아주세요.
                  <br />
                  공병을 들고 멀리 나갈 필요 없이 집에서
                  <br />
                  편하게 순환에 참여하실 수 있습니다.
                </p>
              </div>
              <p className="route_bar"></p>
              <div className="route_2_set">
                <img src="img/route2.png"></img>
                <p className="coment">
                  *공병 3개 이상 수거 or 제품 배송 시 맞교환 수거
                </p>
              </div>
            </div>
            <div className="route_2 route_right_Tab">
              <img src="img/route2.png"></img>
              <p className="route_bar"></p>
              <div className="content">
                <p className="route_title">
                  문 앞의 간편한
                  <br />
                  친환경 실천
                </p>
                <p className="route_text">
                  앱이나 웹을 통해 '수거 신청'을 누른 뒤,
                  <br />
                  용기를 상자에 담아 문 앞에 놓아주세요.
                  <br />
                  공병을 들고 멀리 나갈 필요 없이 집에서
                  <br />
                  편하게 순환에 참여하실 수 있습니다.
                </p>
              </div>
            </div>
            <div className="route_3 route_left">
              <img src="img/route3.png"></img>
              <p className="route_bar"></p>
              <div className="content">
                <p className="route_title">
                  그린루프가 직접
                  <br />
                  찾아가는 수거
                </p>
                <p className="route_text">
                  약속된 시간에 그린루프 수거팀이
                  <br />
                  방문합니다. 수거된 용기들은 탄소 배출을
                  <br />
                  최소화한 경로로 재활용 센터로
                  <br />
                  이동합니다.
                </p>
              </div>
            </div>
            <div className="route_4 route_right">
              <div className="content">
                <p className="route_title">정밀 세척</p>
                <p className="route_text">
                  수거된 용기는 전문 공정에서 고온 살균 및<br />
                  정밀 세척 과정을 거칩니다. <br />
                  미세한 불순물까지 완벽하게 제거해
                  <br />새 원료와 다름없는 상태가 됩니다.
                </p>
              </div>
              <p className="route_bar"></p>
              <img src="img/route4.png"></img>
            </div>
            <div className="route_4 route_right_Tab">
              <img src="img/route4.png"></img>
              <p className="route_bar"></p>
              <div className="content">
                <p className="route_title">정밀 세척</p>
                <p className="route_text">
                  수거된 용기는 전문 공정에서 고온 살균 및<br />
                  정밀 세척 과정을 거칩니다. <br />
                  미세한 불순물까지 완벽하게 제거해
                  <br />새 원료와 다름없는 상태가 됩니다.
                </p>
              </div>
            </div>
            <div className="route_5 route_left">
              <img src="img/route5.png"></img>
              <p className="route_bar"></p>
              <div className="content">
                <p className="route_title">재가공</p>
                <p className="route_text">
                  분쇄 및 압축 과정을 통해 작은 알갱이 형태로
                  <br />
                  가공합니다. 버려지는 플라스틱 없이
                  <br />
                  자원의 가치를 극대화합니다.
                </p>
              </div>
            </div>
            <div className="route_6 route_right">
              <div className="content">
                <p className="route_title">
                  다시 당신의 곁으로,
                  <br />
                  순환의 완성
                </p>
                <p className="route_text">
                  재활용 공정을 마친 원료는 다시
                  <br />
                  그린루프의 시그니처 용기로 재탄생합니다.
                  <br />
                  당신의 작은 실천으로 완성된 제품은 다시
                  <br />
                  깨끗한 내일을 위해 고객의 곁으로
                  <br />
                  돌아갑니다.
                </p>
              </div>
              <p className="route_bar"></p>
              <img src="img/route6.png"></img>
            </div>
            <div className="route_6 route_right_Tab">
              <img src="img/route6.png"></img>
              <p className="route_bar"></p>
              <div className="content">
                <p className="route_title">
                  다시 당신의 곁으로,
                  <br />
                  순환의 완성
                </p>
                <p className="route_text">
                  재활용 공정을 마친 원료는 다시
                  <br />
                  그린루프의 시그니처 용기로 재탄생합니다.
                  <br />
                  당신의 작은 실천으로 완성된 제품은 다시
                  <br />
                  깨끗한 내일을 위해 고객의 곁으로
                  <br />
                  돌아갑니다.
                </p>
              </div>
            </div>
            <p className="long_line"></p>
            <p className="route_dot"></p>
          </div>
          <div className="route_button">
            <p>수거 신청 바로가기</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Product4;
