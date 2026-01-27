import { useState, useEffect, useRef } from "react";
import "./Main_cont2.css";

const Main_cont2 = ({ scrollRefs, viewRefs }) => {
  return (
    <>
      <div
        className='section-3' /* 여기는 세번째 */
        ref={(el) => {
          if (scrollRefs?.p3Ref) scrollRefs.p3Ref.current = el;
          if (viewRefs?.p3ViewRef) viewRefs.p3ViewRef(el);
        }}
      >
        <div className='section-content' data-aos='fade-up'>
          <h2 data-aos='fade-up'>Our, Commitment</h2>
          <p className='intro-text' data-aos='fade-up'>
            선순환을 목표로 소비자를 참여시키고, <br />
            산업을 확장시키며, 다음 세대를 준비시킵니다.
          </p>
          <div className='subtitle' data-aos='fade-up'>
            " 우리의 활동기록 "
          </div>

          <div className='commitment-items' data-aos='fade-up'>
            {/* 첫 번째 항목 */}
            <div className='commitment-item left' data-aos='fade-right'>
              <div className='image-container'>
                <img src='img/social.png' alt='지역 사회와 함께' />
                <button className='arrow-btn'>&gt;</button>
              </div>
              <div className='text-container'>
                <h3>
                  지역 사회와 함께 사용하는
                  <br />
                  '순환 인프라'를 구축
                </h3>
                <div className='divider'></div>
                <p>
                  지역 사회와 함께{" "}
                  <span className='bold'>'순환 파트너십 프로그램'</span>을 운영,
                  <br />
                  지역 상권과 상생 하며 환경 실천을
                  <br />
                  동네 단위 생활 습관으로 정착 할 수 있도록 합니다.
                </p>
              </div>
            </div>

            <div className='commitment-item right' data-aos='fade-left'>
              <div className='image-container'>
                <img src='img/class.png' alt='환경 교육' />
                <button className='arrow-btn'>&gt;</button>
              </div>
              <div className='text-container'>
                <h3>
                  청소년-청년 대상
                  <br />
                  '환경 리터러시 디자인 교육'
                </h3>
                <div className='divider'></div>
                <p>
                  환경 문제를 어려운 문제가 아닌
                  <br />
                  이해와 선택의 문제로 인식 할 수 있도록
                  <br />
                  다양한 교육 프로그램을 통하여
                  <br />
                  다음 세대에게{" "}
                  <span className='bold'>'환경을 이해하는 도구'</span>를 제공
                  합니다.
                </p>
              </div>
            </div>

            {/* 세 번째 항목 */}
            <div className='commitment-item left' data-aos='fade-right'>
              <div className='image-container'>
                <img src='img/bottles.png' alt='Join The Circle' />
                <a href='#'>
                  <button className='arrow-btn'>&gt;</button>
                </a>
              </div>
              <div className='text-container'>
                <h3 className='blue-title'>
                  Join The Circle
                  <br />
                  '자연 순환' 캠페인
                </h3>
                <div className='divider'></div>
                <p>
                  그린루프는 2020년부터 굿팩 수거를 시작했습니다.
                  <br />
                  2021년부터는 이를{" "}
                  <span className='bold'>'Join The Circle'</span> 캠페인으로
                  <br />
                  확장하여 자원 순환 활동을 널리 알리고,
                  <br />
                  제로웨이스트 샵, 지자체, 학교 등과 연대하고 있습니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* our impact */}

      <section
        className='section-4' /* 여기는 네번째 */
        ref={(el) => {
          if (scrollRefs?.p4Ref) scrollRefs.p4Ref.current = el;
          if (viewRefs?.p4ViewRef) viewRefs.p4ViewRef(el);
        }}
      >
        <div className='section-inner' data-aos='fade-up'>
          {/* 상단 타이틀 */}
          <h2 className='impact-title' data-aos='fade-up'>
            Our, Impact <span className='dot' />
          </h2>

          <p className='impact-subtitle' data-aos='fade-up'>
            우리는 <span className='highlight'>ESG</span> 활동과 성과를 투명하게
            공개하여 <br />
            선한 영향력을 향해 걸어갑니다.
          </p>

          {/* 중간 헤더 + 버튼 라인 */}
          <div className='impact-row' data-aos='fade-up'>
            <div className='impact-heading'>
              <h3 data-aos='fade-up'>Impact that Matters</h3>
              <div className='impact-underline' data-aos='fade-right'>
                <span />
              </div>
            </div>

            <a href='#'>
              <button className='esg-button'>ESG 더보기 &gt;</button>
            </a>
          </div>

          {/* 카드 영역 */}
          <div className='esg-cards'>
            <div
              className='esgcard e_card'
              data-aos='fade-up'
              data-aos-delay='200'
            >
              <img src='img/E.svg' alt='e' />
              <a href='#'>
                <button className='card-btn'>&gt;</button>
              </a>
            </div>
            <div
              className='esgcard s_card'
              data-aos='fade-up'
              data-aos-delay='400'
            >
              <img src='img/S.svg' alt='s' />
              <a href='#'>
                <button className='card-btn'>&gt;</button>
              </a>
            </div>
            <div
              className='esgcard g_card'
              data-aos='fade-up'
              data-aos-delay='600'
            >
              <img src='img/G.svg' alt='g' />
              <a href='#'>
                <button className='card-btn'>&gt;</button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default Main_cont2;
