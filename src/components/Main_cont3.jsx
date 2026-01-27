import { useState, useEffect, useRef } from "react";
import "./Main_cont3.css";

const Main_cont3 = ({ scrollRefs, viewRefs }) => {
  return (
    <>
      <div
        className='section-5' /* 여기는 다섯번째 */
        ref={(el) => {
          if (scrollRefs?.p5Ref) scrollRefs.p5Ref.current = el;
          if (viewRefs?.p5ViewRef) viewRefs.p5ViewRef(el);
        }}
      >
        <div className='JoinTheCircle'>
          <h2 className='j_title' data-aos='fade-up'>
            Join The Circle{" "}
          </h2>
          <p className='message' data-aos='fade-up'>
            용기가 다시 용기로 태어나는
            <br /> <span>" Bottle to Bottle "</span> <br />이 실현될 수 있도록
            다 쓴 공병을 그린루프로 보내주세요.
            <br /> 산업을 확장시키며, 다음 세대를 준비 시킵니다.
          </p>
        </div>
        <div className='Circle-content'>
          <img
            className='Circle'
            data-aos='zoom-in'
            src='img/jointhecircle_t.svg'
            alt='Circle'
          />
        </div>
        <div className='reward-banner'>
          <div className='reward-text' data-aos='fade-right'>
            <p>
              <span>●</span> 지구를 위한 발걸음에 적립금 리워드로
              보답하겠습니다.
            </p>
            <a href='#'>
              <button className='reward-button'>Get The Reward &gt;</button>
            </a>
          </div>

          <div className='Guide-text' data-aos='fade-left'>
            <p>
              <span>●</span> 그린루프의 용기 배출 가이드를 확인해보세요.
            </p>
            <a href='#'>
              <button className='reward-button'>Disposal Guide &gt;</button>
            </a>
          </div>
          <div className='circle-bus' data-aos='fade-up'>
            <img src='img/Object.png' alt='CircleBus' />
            <p>
              공병 수거 신청으로 <br />
              여러분도<span> 아름다운 순환(Circle)</span> 에 <br />
              동참해 보세요 !
            </p>
          </div>
          <a href='#'>
            <button className='CircleBus-button'>수거신청방법 &gt;</button>
          </a>
        </div>
      </div>
    </>
  );
};

export default Main_cont3;
