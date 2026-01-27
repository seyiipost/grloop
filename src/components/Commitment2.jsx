import './Commitment2.css';

function Commitment2({ scrollRefs, viewRefs }) {
  return (
    <>
      {/* 1. ESG 평가 결과 섹션 */}
      <div
        className="esg-evaluation"
        data-aos="fade-up" /* 4번구역 */
        ref={(el) => {
          if (scrollRefs?.p4Ref) scrollRefs.p4Ref.current = el;
          if (viewRefs?.p4ViewRef) viewRefs.p4ViewRef(el);
        }}
      >
        <h2 className="section-title">ESG 평가 결과</h2>
        <p className="section-sub">
          국내외 평가 기관이 인정한 글로벌 수준의 ESG 경영 성과
        </p>
        <div className="eval-grid" data-aos="flip-left">
          <div className="eval-card">
            <img className="logo" src="img/msci_logo.png" alt="MSCI" />
            <h3>
              ESG 평가 <br />
              A등급 2년 연속 획득
            </h3>
            <p>(2023-2024)</p>
            <div className="eval-badge">
              <img src="img/icon01.png" alt="msci_icon" />
            </div>
          </div>

          <div className="eval-card">
            <img className="logo" src="img/esg_logo.png" alt="MSCI" />
            <h3>
              ESG 평가 통합 부문 <br />
              A등급 4년 연속 획득
            </h3>
            <p>(2021-2024)</p>
            <div className="eval-badge">
              <img src="img/icon02.png" alt="esg_icon" />
            </div>
          </div>

          <div className="eval-card">
            <img className="logo" src="img/snp_logo.png" alt="MSCI" />
            <h3>
              ESG 평가 2년 연속 <br />
              <span>'Top 1'</span>로 선정
            </h3>
            <p>(2023-2024)</p>
            <div className="eval-badge">
              <img src="img/icon03.png" alt="msci_icon" />
            </div>
          </div>

          <div className="eval-card">
            <img className="logo" src="img/cdp_logo.png" alt="MSCI" />
            <h3>
              Climate Change <br />
              2년 연속 리더십A 획득
            </h3>
            <p>(2023-2024)</p>
            <div className="eval-badge">
              <img src="img/icon04.png" alt="sdp_icon" />
            </div>
          </div>
        </div>
      </div>

      {/* 2. ESG 주요지표 섹션 */}

      <div
        className="esg-indicators"
        style={{
          backgroundImage: "url('/img/gra_bg.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          width: '100%',
          minHeight: '780px',
        }}
      >
        <h2 className="section-title" data-aos="fade-up">
          ESG 주요지표
        </h2>
        <p className="section-sub">
          매일의 기록이 모여 만드는 투명하고 건강한 기업 성장의 발자취
        </p>
        <div className="indicator-grid" data-aos="flip-left">
          <div className="ind-card">
            <img src="img/esg_result_01.png" />
            <span>환경</span>
            <h3>온실가스 배출량</h3>
            <p className="value">96,633 tCO2e</p>
            <p className="sub-val">
              (scope1 + scope2)
              <br />
              시장기반 방법론 기준
            </p>
            <div className="ind-icon">
              <img className="icon icon1" src="img/icon05.png" alt="icon" />
            </div>
          </div>

          <div className="ind-card">
            <img src="img/esg_result_02.png" />
            <span>거버넌스</span>
            <h3>시외이사 구성 비율</h3>
            <p className="value">62.5%</p>
            <p className="sub-val">
              이사회의 독립성 확보
              <br />
              (2025년 4월 기준)
            </p>
            <div className="ind-icon">
              <img className="icon icon2" src="img/icon06.png" alt="icon" />
            </div>
          </div>

          <div className="ind-card">
            <img src="img/esg_result_03.png" />
            <span>사회</span>
            <h3>사회공헌 기부금</h3>
            <p className="value">13,739백만원</p>
            <p className="sub-val">
              연결을 통한
              <br />
              지역사회 상생
            </p>
            <div className="ind-icon">
              <img className="icon icon3" src="img/icon07.png" alt="icon" />
            </div>
          </div>

          <div className="ind-card">
            <img src="img/esg_result_01.png" />
            <span>환경</span>
            <h3>재생에너지</h3>
            <p className="value">10,905 MWh</p>
            <p className="sub-val">
              23년 대비 <br />
              2.7배 증가
            </p>
            <div className="ind-icon">
              <img className="icon icon4" src="img/icon08.png" alt="icon" />
            </div>
          </div>

          <div className="ind-card">
            <img src="img/esg_result_03.png" />
            <span>사회</span>
            <h3>주요기능 접근성</h3>
            <p className="value">적용률 88.3%</p>
            <p className="sub-val">
              모두가 누리는
              <br />
              서비스
            </p>
            <div className="ind-icon">
              <img className="icon icon5" src="img/icon09.png" alt="icon" />
            </div>
          </div>
        </div>
      </div>

      {/* 3. ESG 보고서 & 정책 섹션 */}
      <div className="esg-reports" data-aos="fade-up">
        <h2 className="section-title">ESG 보고서 & 정책</h2>
        <div className="report-main-card">
          <div className="report-text">
            <p className="brand">Green Loop ESG Report</p>
            <h3>2025 ESG 보고서</h3>
            <p className="text">
              지속가능한 기업을 만들어가기 위한 Green Loop의 약속과 책임을 담은
              <br />
              ESG 보고서를 매년 발간하고 있습니다.
            </p>
          </div>
          <div className="report-btns">
            <button>
              국문{' '}
              <a href="#">
                <img src="img/download.svg" />
              </a>
            </button>
            <button>
              영문{' '}
              <a href="#">
                <img src="img/download.svg" />
              </a>
            </button>
            <button>
              시각장애인용 대체자료{' '}
              <a href="#">
                <img src="img/download.svg" />
              </a>
            </button>
          </div>
        </div>
        <div className="sub-text">
          <h5>
            *’시각장애인 대체자료’는 시각장애인과 독서장애인을 위해 데이지
            (Digital Accessible Information System: DAISY)파일로 제공되며,
            별도의 플레이어나 기기를 통해서만 이용이 가능합니다. 보다 자세한
            이용 방법은 국립장애인도서관 페이지를 참고하시기 바랍니다.
          </h5>
        </div>
        <div className="policy-grid">
          <a href="#">
            <div className="policy-item">
              <img src="img/icon11.png" />
              <div className="policy-text">
                <h4>보고서 아카이브</h4>
                <p>ESG 관련 보고서</p>
              </div>
            </div>
          </a>
          <a href="#">
            <div className="policy-item">
              <img src="img/icon10.png" />
              <div className="policy-text">
                <h4>정책과 규정</h4>
                <p>ESG 경영 관련 정책</p>
              </div>
            </div>
          </a>
        </div>
      </div>
    </>
  );
}

export default Commitment2;
