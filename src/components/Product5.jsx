import './Product5.css';

function Product5({ scrollRef, viewRef }) {
  return (
    <>
      <div
        className="Product5" /* 5번구역 */
        ref={(el) => {
          if (scrollRef) scrollRef.current = el;
          if (viewRef) viewRef(el);
        }}
      >
        <div className="center">
          <div className="mush_pickup1">
            <p className="mush_title title1">왜 완충제는 수거하지 않나요?</p>
            <p className="mush_subtitle">
              불필요한 수고 대신,
              <br />
              <span>자연으로 돌려보내는</span> 가장 현명한 선택
            </p>
            <div className="mush_boxes">
              <div className="mush_box box1">
                <img src="img/mush_box1.png" />
                <div className="mush_box_right">
                  <p className="mush_box_title">
                    <span>[자연 배양]</span> 스스로 자라난 생명체
                  </p>
                  <p className="mush_box_text">
                    생명체 농업 폐기물과 버섯 균사체가 만나 스스로
                    <br />
                    자라난 소재로, <span>살아있는 완충제</span>입니다.
                  </p>
                </div>
              </div>
              <div className="mush_box box2">
                <img src="img/mush_box2.png" />
                <div className="mush_box_right">
                  <p className="mush_box_title">
                    <span>[자연 배양]</span> 스스로 자라난 생명체
                  </p>
                  <p className="mush_box_text">
                    생명체 농업 폐기물과 버섯 균사체가 만나 스스로
                    <br />
                    자라난 소재로, <span>살아있는 완충제</span>입니다.
                  </p>
                </div>
              </div>
              <div className="mush_box box3">
                <img src="img/mush_box3.png" />
                <div className="mush_box_right">
                  <p className="mush_box_title">
                    <span>[자연 배양]</span> 스스로 자라난 생명체
                  </p>
                  <p className="mush_box_text">
                    생명체 농업 폐기물과 버섯 균사체가 만나 스스로
                    <br />
                    자라난 소재로, <span>살아있는 완충제</span>입니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="mush_pickup2">
            <p className="mush_title title2">완충제 처리</p>
            <div className="mush_set set1">
              <p className="mush_subtitle">마당이나 화분이 있다면</p>
              <div className="mush_box_gray">
                <div className="mush_left">
                  <img src="img/mush1.png" />
                  <p>
                    완충제를 잘게 부수어
                    <br />
                    <span>흙에 섞어주세요.</span>
                  </p>
                </div>
                <img className="arrow" src="img/arrow1-1.png"></img>
                <div className="mush_right">
                  <img src="img/mush2.png" />
                  <p>
                    <span>45일 이내에 자연 분해</span>되어
                    <br />
                    식물의 영양분이 됩니다.
                  </p>
                </div>
              </div>
            </div>
            <div className="mush_set set2">
              <p className="mush_subtitle">마당이나 화분이 없다면</p>
              <div className="mush_box_gray">
                <div className="mush_left">
                  <img src="img/mush3.png" />
                  <p>
                    고민하지 말고
                    <br />
                    <span>일반 쓰레기로 버려주세요.</span>
                  </p>
                </div>
                <img className="arrow" src="img/arrow1-1.png"></img>
                <div className="mush_right">
                  <img src="img/mush4.png" />
                  <p>
                    매립 시에도 토양을
                    <br />
                    오염시키지 않고
                    <br />
                    <span>자연으로 돌아갑니다.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="box_dis">
            <div className="box_title">
              <p>박스 분리배출</p>
            </div>
            <div className="box_dis_sets">
              <div className="box_dis_set">
                <div className="box_dis_circle">
                  <img src="img/box1.png"></img>
                </div>
                <p className="box_dis_text">
                  박스에 붙은 테이프를
                  <br />
                  억지로{' '}
                  <span>
                    뜯어낼 필요가
                    <br />
                    없습니다.
                  </span>
                </p>
              </div>
              <div className="box_dis_set">
                <div className="box_dis_circle">
                  <img src="img/box2.png"></img>
                </div>
                <p className="box_dis_text">
                  테이프가 붙은 상태
                  <br />
                  그대로 박스를납작하게
                  <br />
                  접어<span> 종이로 배출해 주세요.</span>
                </p>
              </div>
              <div className="box_dis_set">
                <div className="box_dis_circle">
                  <img src="img/box3.png"></img>
                </div>
                <p className="box_dis_text">
                  수용성 테이프를 사용해
                  <br />
                  재활용 공정에서 물에 녹아
                  <br />
                  <span>자동으로 분리됩니다.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Product5;
