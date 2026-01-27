import './Commitment1.css';

function Commitment1({ scrollRefs, viewRefs }) {
  return (
    <>
      <div id="container">
        <div className="esg-container" data-aos="fade-up">
          <div
            ref={(el) => {
              if (scrollRefs?.p1Ref) scrollRefs.p1Ref.current = el;
              if (viewRefs?.p1ViewRef) viewRefs.p1ViewRef(el);
            }}
          >
            <div className="green-loop">
              <p className="sub-title">당신의 일상이 지구의 숨통이 되는 곳</p>
              <h2 className="main-title">Green loop</h2>
              <p className="desc">
                신뢰할 수 있는 원료와 책임 있는 생산의 약속
              </p>

              <div className="loop-visual">
                <span className="arrow arrow-1">
                  <img src="img/icon_arrow.svg" />
                </span>
                <span className="arrow arrow-2">
                  <img src="img/icon_arrow.svg" />
                </span>
                <span className="arrow arrow-3">
                  <img src="img/icon_arrow.svg" />
                </span>

                <div className="loop-center">
                  지속 가능한
                  <br />
                  성장을 향한 순환
                </div>
                <div className="circle item-1">
                  <img src="img/greenloof_01.svg" />
                  <p>원료의 진정성</p>
                </div>
                <div className="circle item-2">
                  <img src="img/greenloof_02.svg" />
                  <p>제품의 결과</p>
                </div>
                <div className="circle item-3">
                  <img src="img/greenloof_03.svg" />
                  <p>전 과정 책임</p>
                </div>
              </div>
            </div>

            <div className="esg-section environment" data-aos="fade-up">
              <h2 className="section-title">Environment</h2>
              <p className="section-desc">
                타협하지 않는 원칙으로 완성하는 가장 순수한 순환
              </p>

              <div className="content-row">
                <div className="contentrow_01" data-aos="zoom-in-up">
                  <div className="img-box">
                    <img src="img/environment_01.jpg" />
                  </div>
                  <div className="text-box">
                    <h3>지속 가능한 원료 사용</h3>
                    <h4>
                      그린루프는 지구에 남겨지지 않는 원료만을 사용합니다.
                    </h4>
                    <p>
                      단순한 천연 소재를 넘어 재활용과 환경 윤리를 준수하는
                      최상위 원료만을 엄선합니다. 모든 데이터를 투명하게
                      공개하여 믿을 수 있는 지속 가능한 가치를 실현하겠습니다.
                    </p>
                  </div>
                </div>

                <div className="contentrow_02" data-aos="zoom-in-up">
                  <div className="img-box">
                    <img src="img/environment_02.jpg" />
                  </div>
                  <div className="text-box">
                    <h3>눈속임 없는 환경 기여 제품</h3>
                    <h4>쓸수록 지구에 이로운 제품을 만듭니다.</h4>
                    <p>
                      단순한 유행을 넘어 배출 최소화와 자원 절약에 기여하는
                      설계를 지향합니다. 환경 문제의 해결책이 될 수 있도록
                      제품의 본질적인 가치와 실질적인 변화에 집중합니다.
                    </p>
                  </div>
                </div>

                <div className="contentrow_03" data-aos="zoom-in-up">
                  <div className="img-box">
                    <img src="img/environment_03.jpg" />
                  </div>
                  <div className="text-box">
                    <h3>생산부터 폐기까지, 완전한 순환 시스템</h3>
                    <h4>처음부터 끝까지, 지구를 위한 그린루프의 약속입니다.</h4>
                    <p>
                      재생 에너지 생산부터 100% 재활용 포장재 사용 및 제품 직접
                      회수까지 전 과정 순환시스템을 구축했습니다. 이를 통해
                      고객은 구매부터 폐기까지 환경 부담 없는 지속 가능한 소비를
                      경험하게 됩니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="esg-section social"
            data-aos="fade-up" /* 2번구역 */
            ref={(el) => {
              if (scrollRefs?.p2Ref) scrollRefs.p2Ref.current = el;
              if (viewRefs?.p2ViewRef) viewRefs.p2ViewRef(el);
            }}
          >
            <h2 className="section-title">Social</h2>
            <p className="section-desc">
              당신과 우리, 그리고 사회를 잇는 따뜻한 책임감
            </p>

            <div className="social-flex-container">
              <div className="social-row">
                <div className="social-item active bg-image item-1">
                  <div className="content-box">
                    <h3 className="item-title">
                      임직원과 함께하는 <br />
                      책임 경영
                    </h3>
                    <div className="detail-text">
                      <p>안전하고 공정한 근무 환경</p>
                      <p>사람이 중심이 되는 기업</p>
                      <p>성장과 존중의 조직 문화</p>
                    </div>
                  </div>
                  <div className="arrow-icon">
                    <img src="img/right_arrow.svg" />
                  </div>
                </div>

                <div className="social-item bg-image item-2">
                  <div className="content-box">
                    <h3 className="item-title">
                      공급망 전반의 <br />
                      사회적 책임
                    </h3>
                    <div className="detail-text">
                      <p>윤리적이고 투명한 파트너십</p>
                      <p>친환경 기업은 혼자 깨끗할 수 없다</p>
                      <p>책임 있는 생산 과정</p>
                    </div>
                  </div>
                  <div className="arrow-icon">
                    <img src="img/right_arrow.svg" />
                  </div>
                </div>
              </div>
              <div className="social-row">
                <div className="social-item bg-image item-3">
                  <div className="content-box">
                    <h3 className="item-title">
                      고객과 사회를 위한 <br />
                      가치 창출
                    </h3>
                    <div className="detail-text">
                      <p>안전하고 신뢰할 수 있는 제품</p>
                      <p>투명한 커뮤니케이션</p>
                    </div>
                  </div>
                  <div className="arrow-icon">
                    <img src="img/right_arrow.svg" />
                  </div>
                </div>

                <div className="social-item bg-image item-4">
                  <div className="content-box">
                    <h3 className="item-title">
                      지역사회와 함께하는 <br />
                      지속가능성
                    </h3>
                    <div className="detail-text">
                      <p>지역사회 기여 활동</p>
                      <p>지속가능한 생활 확산</p>
                    </div>
                  </div>
                  <div className="arrow-icon">
                    <img src="img/right_arrow.svg" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="esg-section governance"
            /* 3번구역 */ data-aos="fade-up"
            ref={(el) => {
              if (scrollRefs?.p3Ref) scrollRefs.p3Ref.current = el;
              if (viewRefs?.p3ViewRef) viewRefs.p3ViewRef(el);
            }}
          >
            <h2 className="section-title">Governance</h2>
            <p className="section-desc">
              체계적인 시스템 위에 세워진 지속 가능한 신뢰의 기록
            </p>

            <div className="grid-layout">
              <div className="grid-item" data-aos="zoom-in-up">
                <div className="img-box">
                  <img src="img/gov_01.jpg" />
                </div>
                <div className="text-box">
                  <h3>친환경 소재 사용 원칙 수립</h3>
                  <div className="title-line"></div>
                  <p>
                    제품 설계 시 친환경 소재 사용과 재활용성 검토를 의무화하여
                    환경 영향을 최소화하고 있습니다. 이를 바탕으로 단일 소재
                    사용 등 종합 기준을 수립하여 일관된 친환경 경영 시스템을
                    운영합니다.
                  </p>
                </div>
              </div>
              <div className="grid-item grid-item-right" data-aos="zoom-in-up">
                <div className="text-box text-box-right">
                  <h3>협력업체 선정 시 환경 기준 적용</h3>
                  <div className="title-line"></div>
                  <p>
                    공급업체 선정 시 환경 기준을 주요 항목으로 평가하고 기준
                    미달 시 거래 제한 등 엄격히 관리합니다. 이를 통해 기업의 ESG
                    가치를 공급망 전체로 확장하며 지속 가능한 상생 체계를
                    구축하고 있습니다.
                  </p>
                </div>
                <div className="img-box">
                  <img src="img/gov_02.jpg" />
                </div>
              </div>
              <div className="grid-item" data-aos="zoom-in-up">
                <div className="img-box">
                  <img src="img/gov_03.jpg" />
                </div>
                <div className="text-box">
                  <h3>환경 목표 달성 여부 정기 점검</h3>
                  <div className="title-line"></div>
                  <p>
                    플라스틱 감축 등 구체적인 환경 목표를 수립하고 정기적인 점검
                    체계를 통해 운영 방식을 개선합니다. 단순한 경영을 넘어 ESG
                    경영이 실질적이고 지속적으로 실행되는 구조를 유지하고
                    있습니다.
                  </p>
                </div>
              </div>
              <div className="grid-item grid-item-right" data-aos="zoom-in-up">
                <div className="text-box">
                  <h3>ESG 관련 정보 외부 공개를 통한 투명성 강화</h3>
                  <div className="title-line"></div>
                  <p>
                    ESG 활동과 성과를 리포트로 투명하게 공개하여 이해관계자와의
                    신뢰를 구축합니다. 플라스틱 감축 등 구체적인 데이터로 환경
                    책임을 증명하며 경영의 진정성을 보여줍니다.
                  </p>
                </div>
                <div className="img-box">
                  <img src="img/gov_04.jpg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Commitment1;
