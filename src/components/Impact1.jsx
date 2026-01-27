import './Impact1.css';

function Impact1({ scrollRefs, viewRefs }) {
  return (
    <>
      <div
        /* 1번구역 */
        ref={(el) => {
          if (scrollRefs?.p1Ref) scrollRefs.p1Ref.current = el;
          if (viewRefs?.p1ViewRef) viewRefs.p1ViewRef(el);
        }}
      >
        <div className="campaign-box" data-aos="fade-up">
          <p className="sub-title">자연 순환 캠페인</p>
          <h1>Join The Circle</h1>
          <div className="description">
            <p>그린루프는 2020년부터 공병 수거를 시작했습니다.</p>
            <p>
              2021년부터는 이를 'Join The Circle' 캠페인으로 확장하여
              <br />
              자원 순환 활동을 널리 알리고,
              <br />
              제로웨이스트 샵, 지자체, 학교 등과 연대하고 있습니다.
            </p>
            <p>
              공병 수거 신청으로 여러분도 이 아름다운 순환(Circle)에 동참해
              보세요.
            </p>
            <br />
            <p>
              그린루프는 재활용 플라스틱(PCR) 100% 페트 용기와
              <br />
              재활용 유리 90% 용기를 사용합니다.
              <br />
              용기가 다시 용기로 태어나는 Bottle to Bottle이 실현될 수 있도록,
              <br />다 쓴 공병을 그린루프로 보내주세요.
            </p>
            <br />
            <p>지구를 위한 발걸음에 적립금 리워드로 보답하겠습니다.</p>
          </div>
        </div>

        <div className="process-container" data-aos="zoom-in-right">
          <div className="process-group">
            <span className="badge glass">Glass</span>
            <div className="steps">
              <div className="step">
                <div className="img-box">
                  <img src="img/join_01.jpg" alt="용기 수거" />
                </div>
                <p>용기 수거</p>
              </div>
              <div className="arrow"></div>
              <div className="step">
                <div className="img-box">
                  <img src="img/join_02.jpg" alt="분류 및 세척" />
                </div>
                <p>분류 및 세척</p>
              </div>
              <div className="arrow"></div>
              <div className="step">
                <div className="img-box">
                  <img src="img/join_03.jpg" alt="융합 용해" />
                </div>
                <p>
                  파유리 90%, 규사 10%
                  <br />
                  융합 용해
                </p>
              </div>
              <div className="arrow"></div>
              <div className="step">
                <div className="img-box highlight">
                  <img src="img/join_04.jpg" alt="재탄생" />
                </div>
                <p className="green-text">
                  그린루프 제품으로
                  <br />
                  재탄생
                </p>
              </div>
            </div>
          </div>

          <div className="process-group" data-aos="zoom-in-right">
            <span className="badge plastic">Plastic</span>
            <div className="steps">
              <div className="step">
                <div className="img-box">
                  <img src="img/join_02_01.jpg" alt="용기 수거" />
                </div>
                <p>용기 수거</p>
              </div>
              <div className="arrow"></div>
              <div className="step">
                <div className="img-box">
                  <img src="img/join_02_02.jpg" alt="분류 및 세척" />
                </div>
                <p>분류 및 세척</p>
              </div>
              <div className="arrow"></div>
              <div className="step">
                <div className="img-box">
                  <img src="img/join_02_03.jpg" alt="PCR 펠릿" />
                </div>
                <p>PCR 펠릿 제조</p>
              </div>
              <div className="arrow"></div>
              <div className="step">
                <div className="img-box highlight">
                  <img src="img/join_02_04.jpg" alt="재탄생" />
                </div>
                <p className="green-text">
                  그린루프 제품으로
                  <br />
                  재탄생
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="btn-area" data-aos="flip-left">
          <a href="#" className="reward-btn">
            Get The Reward &gt;
          </a>
        </div>

        <div className="review-section" data-aos="fade-up">
          <h2 className="review-title">Review</h2>
          <p className="review-sub">
            지구를 위한 아름다운 순환에 동참한 분들의 이야기
          </p>
          <div className="more-link">
            <a href="#">MORE &gt;</a>
          </div>
          <div
            className="review-grid"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
          >
            <div className="review-card">
              <a href="#">
                <img
                  className="card-img-01"
                  src="img/review_1_1.jpg"
                  alt="리뷰이미지"
                />
                <div className="review-text">
                  <h3>
                    버려지는 병이 아닌 새로운 시작
                    <br />
                    함께 만드는 건강한 지구의 선순환
                  </h3>
                  <p>
                    그동안 다 쓴 화장품 공병을 버릴 때마다 늘 마음이 무거웠어요.
                    하지만 그린루프의 캠페인을 알고 나서부터는 비우는 즐거움이
                    생겼어요. 깨끗하게 씻은 공병을 문 앞에 내놓기만 하면 다시
                    새로운 제품의 용기로 태어난다는 게 정말 신기하고
                    뿌듯하더라고요.
                  </p>
                </div>
              </a>
            </div>
            <div className="review-card">
              <a href="#">
                <img
                  className="card-img-02"
                  src="img/review_1_2.jpg"
                  alt="리뷰이미지"
                />
                <div className="review-text">
                  <h3>
                    간편한 신청으로 실천하는 <br />
                    제로 웨이스트
                  </h3>
                  <p>
                    환경을 위하는 마음은 있었지만 실천하는 방법이 막막했어요.
                    그린루프는 공병 수거 신청이 간편하고 리워드 혜택까지
                    확실하니 안 할 이유가 없더라고요. 앱에서 클릭 몇 번이면
                    신청이 끝나고, 쌓인 포인트로 다시 제품을 구매할 때 할인도
                    받을 수 있어서 경제적이기도 해요.
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Impact1;
