import { useState, useEffect, useRef } from "react";
import "./Main_cont4.css";

const Main_cont4 = ({ scrollRefs, viewRefs }) => {
  return (
    <>
      <div
        className='section-6' /* 여기는 여섯번째 */
        ref={(el) => {
          if (scrollRefs?.p6Ref) scrollRefs.p6Ref.current = el;
          if (viewRefs?.p6ViewRef) viewRefs.p6ViewRef(el);
        }}
      >
        <div className='news-content' data-aos='fade-up'>
          <h2>Green Loop News</h2>
          <div className='sub-text'>
            {" "}
            "더 깨끗한 지구를 위한 약속, 그린루프의 통합 뉴스"{" "}
          </div>
          <p className='news-text'>
            그린루프의 생생하고 다양한 소식을 전해드립니다. <br />
            우리의 이야기와 함께해 주세요.
          </p>
        </div>
        {/* news-section 시작 */}
        <div className='news-section'>
          {/* 카드 1 */}
          <div className='news-card'>
            <div className='news-thumb'>
              <img src={`${import.meta.env.base_urlbase_url}img/beawax.jpg' alt='비왁스' />
            </div>
            <h4 className='news-label'>News Release</h4>
            <p className='news-headline'>
              <a href='#'>
                {" "}
                "먹어도 안전한 랩 ?" 그린루프, 씻어서 다시 쓰는 '비왁스 랩'으로
                주목
              </a>
            </p>
            <div className='news-underline'>
              <span />
            </div>
          </div>

          {/* 카드 2 */}
          <div className='news-card'>
            <div className='news-thumb'>
              <img src={`${import.meta.env.base_urlbase_url}img/award.png' alt='어워드' />
            </div>
            <h4 className='news-label'>News Release</h4>
            <p className='news-headline'>
              <a href='#'>
                디자인과 환경을 동시에 잡다.감각적인 디자인으로 "디자인 어워드
                수상"
              </a>
            </p>
            <div className='news-underline'>
              <span />
            </div>
          </div>

          {/* 카드 3 */}
          <div className='news-card'>
            <div className='news-thumb'>
              <img src={`${import.meta.env.base_urlbase_url}img/beachclean.png' alt='해변청소' />
            </div>
            <h4 className='news-label'>News Release</h4>
            <p className='news-headline'>
              <a href='#'>
                그린루프와 함께하는 청소년 환경 캠핑 프로그램 "바다야 우리가
                도와줄게!"
              </a>
            </p>
            <div className='news-underline'>
              <span />
            </div>
          </div>

          {/* 카드 4 */}
          <div className='news-card'>
            <div className='news-thumb'>
              <img src={`${import.meta.env.base_urlbase_url}img/online.jpg' alt='온라인유통' />
            </div>
            <h4 className='news-label'>News Release</h4>
            <p className='news-headline'>
              <a href='#'>
                온라인 유통 채널 확대, 그린루프의 친환경 화장품 용기 공급망 강화
                시스템
              </a>
            </p>
            <div className='news-underline'>
              <span />
            </div>
          </div>

          {/* 카드 5 */}
          <div className='news-card'>
            <div className='news-thumb'>
              <img src={`${import.meta.env.base_urlbase_url}img/pcr.png' alt='pcr공법' />
            </div>
            <h4 className='news-label'>News Release</h4>
            <p className='news-headline'>
              <a href='#'>
                그린루프, 폐플라스틱 재활용한 PCR 공법으로 친환경 패키지 혁신
                선도
              </a>
            </p>
            <div className='news-underline'>
              <span />
            </div>
          </div>

          {/* 카드 6 */}
          <div className='news-card'>
            <div className='news-thumb'>
              <img src={`${import.meta.env.base_urlbase_url}img/soap.jpg' alt='패키징' />
            </div>
            <h4 className='news-label'>News Release</h4>
            <p className='news-headline'>
              <a href='#'>
                {" "}
                그린루프, 글로벌 환경 인증 획득으로 친환경 패키징 시장 경쟁력
                확보
              </a>
            </p>
            <div className='news-underline'>
              <span />
            </div>
          </div>
          <button className='news-button'>News 더보기 &gt;</button>
        </div>{" "}
        {/* news-section 끝 */}
      </div>
      {/* section-5 끝 */}
    </>
  );
};

export default Main_cont4;
