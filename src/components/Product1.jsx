import './Product1.css';

function Product1({ scrollRef, viewRef }) {
  return (
    <>
      <div
        className="Product1" /* 1번구역 */
        ref={(el) => {
          if (scrollRef) scrollRef.current = el;
          if (viewRef) viewRef(el);
        }}
      >
        <div className="center">
          <div className="material_box">
            <div className="title material">
              <p className="title1">소재 혁신</p>
              <p className="title2">Material Innovation</p>
              <p className="title3">
                제품을 담는 용기의 소재부터 환경을 생각합니다.
              </p>
            </div>
            <div className="materialbox1">
              <div className="explain_box1">
                <div className="explain_header">
                  <div className="explain_texts">
                    <p className="explain1">플라스틱 탄성체</p>
                    <p className="explain2">
                      금속 스프링을 플라스틱 탄성체로 대체한 펌프로 <br />
                      분해해서 버리지 않아도 통째로 재활용이 가능합니다.
                    </p>
                  </div>
                  <div className="line_container">
                    <span className="dot"></span>
                    <span className="bar"></span>
                  </div>
                </div>
              </div>
              <div className="explain_box2">
                <div className="explain_header">
                  <div className="explain_texts">
                    <p className="explain1">단일 소재</p>
                    <p className="explain2">
                      용기 전체를 모두 같은 계열의 100% PP{' '}
                      <br className="Tab_br" />
                      혹은 HPDE 소재로 제작해 <br className="PC_br" />
                      통째로 분쇄해
                      <br className="Tab_br" />
                      고품질 재생 원료로 사용할 수 있습니다.
                    </p>
                  </div>
                  <div className="line_container">
                    <span className="dot"></span>
                    <span className="bar"></span>
                  </div>
                </div>
              </div>
              <div className="explain_box3">
                <div className="explain_header">
                  <div className="explain_texts">
                    <p className="explain1">잉크 없는 정보</p>
                    <p className="explain2">
                      제품명, 성분 등에 대한 정보를 레이저 마킹을 이용한
                      <br className="Tab_br" />
                      음각/양각 디자인을 통해 <br className="PC_br" />
                      잉크의 오염 없이
                      <br className="Tab_br" />
                      재생 원료의 순도를 극대화합니다.
                    </p>
                  </div>
                  <div className="line_container">
                    <span className="dot"></span>
                    <span className="bar"></span>
                  </div>
                </div>
              </div>
              {/* <div className='explain_box3'>
                                <div className='explain_header'>
                                    <p className='explain1'>단일 소재</p>
                                    <div className='line_container'>
                                        <span className='dot'></span>
                                        <span className='bar'></span>
                                    </div>
                                </div>
                                <p className='explain2'>용기 전체를 모두 같은 계열의 100% PP 혹은 HPDE 소재로 제작해 <br/>
                                통째로 분쇄해 고품질 재생 원료로 사용할 수 있습니다.</p> 
                            </div> */}
              {/* <div className='explain_box3'>
                                <div className='explain_header'>
                                    <p className='explain1'>잉크 없는 정보</p>
                                    <div className='line_container'>
                                        <span className='dot'></span>
                                        <span className='bar'></span>
                                    </div>
                                </div>
                                <p className='explain2'>제품명, 성분 등에 대한 정보를 레이저 마킹을 이용한 음각/양각 디자인을 통해 <br/>
                                잉크의 오염 없이 재생 원료의 순도를 극대화합니다.</p> 
                            </div> */}
              <div className="img1">
                <a href="#">
                  <img src="img/product_shampoo.png" />
                </a>
              </div>
            </div>
          </div>
          <div className="packaging_box">
            <div className="title packaging">
              <p className="title1">포장과 순환</p>
              <p className="title2">Packaging & Circularity</p>
              <p className="title3">
                그린루프의 포장은 자연에서 시작해 자연으로 돌아갑니다.
              </p>
            </div>
            <div className="packagingbox1">
              <div className="explain_box4">
                <div className="explain_header">
                  <div className="line_container">
                    <span className="bar"></span>
                    <span className="dot"></span>
                  </div>
                  <div className="explain_texts">
                    <p className="explain1">사탕수수 및 재생지 활용</p>
                    <p className="explain2">
                      산림을 파괴하지 않는 비목재지와
                      <br className="Sm_br" />
                      100% 재생지를 사용하고
                      <br className="PC_br" />
                      <br className="Tab_br" />
                      인쇄는 콩기름 잉크를 사용합니다.
                    </p>
                  </div>
                </div>
              </div>

              <div className="explain_box5">
                <div className="explain_header">
                  <div className="line_container">
                    <span className="bar"></span>
                    <span className="dot"></span>
                  </div>
                  <div className="explain_texts">
                    <p className="explain1">버섯 균사체 완충제</p>
                    <p className="explain2">
                      스티로폼 대신 폐기물과 균사체를
                      <br className="Tab_br" />
                      배양해 만든 <br className="PC_br" />
                      완충제를 사용해 사용 후<br className="Tab_br" />
                      마당이나 화분에 버리면 <br className="PC_br" />
                      45일 안에 <br className="Tab_br" />
                      퇴비가 됩니다.
                    </p>
                  </div>
                </div>
              </div>
              <div className="explain_box6">
                <span className="extra_bar"></span>
                <div className="explain_header">
                  <div className="line_container">
                    <span className="bar"></span>
                    <span className="dot"></span>
                  </div>
                  <div className="explain_texts">
                    <p className="explain1">수용성 테이프와 전분 풀</p>
                    <p className="explain2">
                      비닐 테이프 대신 불에 녹는 전분 기반 테이프를 사용해
                      <br />
                      재활용 공정에서 종이와 함께 쉽게 분리되게 합니다.
                    </p>
                  </div>
                </div>
              </div>
              <div className="img2">
                <a href="#">
                  <img src="img/product_box.png" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Product1;
