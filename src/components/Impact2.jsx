import './Impact2.css';

function Impact2({ scrollRefs, viewRefs }) {
  return (
    <>
      {/* 2번구역 */}
      <div
        className="challenge-section"
        data-aos="fade-up"
        ref={(el) => {
          if (scrollRefs?.p2Ref) scrollRefs.p2Ref.current = el;
          if (viewRefs?.p2ViewRef) viewRefs.p2ViewRef(el);
        }}
      >
        <h2 className="section-title">Challenge</h2>
        <p className="section-sub">
          함께 만드는 지속 가능한 미래 그린루프 챌린지
        </p>
        <div className="more-link">
          <a href="#">MORE &gt;</a>
        </div>

        <div
          className="challenge-container"
          data-aos="fade-up"
          data-aos-anchor-placement="top-bottom"
        >
          <div className="challenge-main">
            <a href="#">
              <div className="img-wrapper">
                <img
                  className="challenge-img-01"
                  src="img/challenge_1.jpg"
                  alt="숨은 그린 찾기"
                />
              </div>
              <p className="challenge-label">숨은 그린 찾기</p>
            </a>
          </div>

          <div className="challenge-side">
            <div className="side-item">
              <a href="#">
                <div className="img-wrapper">
                  <img
                    className="challenge-img-02"
                    src="img/challenge_2.jpg"
                    alt="업사이클링 패키지"
                  />
                </div>
                <p className="challenge-label">업사이클링 패키지</p>
              </a>
            </div>
            <div className="side-item">
              <a href="#">
                <div className="img-wrapper">
                  <img
                    className="challenge-img-03"
                    src="img/challenge_3.jpg"
                    alt="친환경 습관으로 나무 키우기"
                  />
                </div>
                <p className="challenge-label">친환경 습관으로 나무 키우기</p>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 섹션 구분선 */}
      <div className="section-divider"></div>

      {/* 3번구역 */}
      <div
        className="news-section"
        data-aos="fade-up"
        ref={(el) => {
          if (scrollRefs?.p3Ref) scrollRefs.p3Ref.current = el;
          if (viewRefs?.p3ViewRef) viewRefs.p3ViewRef(el);
        }}
      >
        <h2 className="section-title">Green Loop News</h2>
        <p className="section-sub">
          더 깨끗한 지구를 위한 약속, 그린루프의 통합 뉴스
        </p>
        <div className="more-link">
          <a href="#">MORE &gt;</a>
        </div>

        <div className="news-grid" data-aos="zoom-out-up">
          <div className="news-item">
            <a href="#">
              <div className="news-img-box">
                <img src="img/news_1.jpg" alt="뉴스" />
              </div>
              <h4 className="news-title">
                그린루프, 폐플라스틱 재활용한 PCR 공법으로 친환경 패키지 확대
                적용 및 탄소 배출 저감을 위한 순환 경제 모델 구축 가속화
              </h4>
              <p className="news-date">2025-12-30</p>
            </a>
          </div>
          <div className="news-item">
            <a href="#">
              <div className="news-img-box">
                <img src="img/news_2.jpg" alt="뉴스" />
              </div>
              <h4 className="news-title">
                온라인 유통 채널 확대, 그린루프 친환경 화장품 용기 공급망
                안정화로 제로 웨이스트 가치 실현 가속화
              </h4>
              <p className="news-date">2025-11-22</p>
            </a>
          </div>
          <div className="news-item">
            <a href="#">
              <div className="news-img-box">
                <img src="img/news_3.jpg" alt="뉴스" />
              </div>
              <h4 className="news-title">
                친환경 소비 가치 실현, 그린루프와 함께하는 제로 웨이스트 캠페인
                전국 확대로 일상 속 탄소 중립 실천 기여
              </h4>
              <p className="news-date">2025-11-07</p>
            </a>
          </div>
          <div className="news-item">
            <a href="#">
              <div className="news-img-box">
                <img src="img/news_4.jpg" alt="뉴스" />
              </div>
              <h4 className="news-title">
                그린루프, 글로벌 환경 인증 획득으로 친환경 패키징 시스템의
                국제적 표준 확립 및 해외 시장 진출 본격화
              </h4>
              <p className="news-date">2025-10-04</p>
            </a>
          </div>
          <div className="news-item">
            <a href="#">
              <div className="news-img-box">
                <img src="img/news_5.jpg" alt="뉴스" />
              </div>
              <h4 className="news-title">
                디자인과 환경을 동시에 잡다, 그린루프의 감각적인 친환경 패키지
                디자인으로 디자인 어워드 등 주요 부문 수상 영예
              </h4>
              <p className="news-date">2025-09-28</p>
            </a>
          </div>
          <div className="news-item">
            <a href="#">
              <div className="news-img-box">
                <img src="img/news_6.jpg" alt="뉴스" />
              </div>
              <h4 className="news-title">
                친환경 원료 공급망 안정화를 통한 국내 주요 화장품 브랜드와의
                전략적 파트너십 체결 및 지속 가능한 원료 생태계 구축
              </h4>
              <p className="news-date">2025-09-17</p>
            </a>
          </div>
          <div className="news-item">
            <a href="#">
              <div className="news-img-box">
                <img src="img/news_7.jpg" alt="뉴스" />
              </div>
              <h4 className="news-title">
                ESG 경영 실천을 위한 자원 순환 모델 완성 및 글로벌 환경 규제
                대응을 통한 지속 가능한 브랜드 가치 강화
              </h4>
              <p className="news-date">2025-08-22</p>
            </a>
          </div>
          <div className="news-item">
            <a href="#">
              <div className="news-img-box">
                <img src="img/news_8.jpg" alt="뉴스" />
              </div>
              <h4 className="news-title">
                친환경 패키지의 한계를 넘어서는 그린루프의 독보적인 친환경
                기술력 기반 고기능성 용기 개발 및 업계 리더십 확보
              </h4>
              <p className="news-date">2025-08-08</p>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Impact2;
