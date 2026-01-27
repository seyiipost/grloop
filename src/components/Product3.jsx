import './Product3.css';

function Product3({ scrollRef, viewRef }) {
  return (
    <>
      <div
        className="Product3" /* 3번구역 */
        ref={(el) => {
          if (scrollRef) scrollRef.current = el;
          if (viewRef) viewRef(el);
        }}
      >
        <div className="center">
          <div className="title disposal">
            <p className="title1">소재 혁신</p>
            <p className="title2">Material Innovation</p>
            <p className="title3">
              제품을 담는 용기의 소재부터 환경을 생각합니다.
            </p>
          </div>
          <p className="plastic">플라스틱 용기 수거</p>
          <div className="plastic_box_set">
            <div className="lines">
              <span className="line"></span>
              <span className="line"></span>
              <span className="line"></span>
            </div>
            <div className="plastic_center_title">
              <p>재활용 품질</p>
              <p>선별 성공률</p>
              <p>재탄생 결과</p>
              <p>자원 관리</p>
            </div>
            <div className="general_box">
              <p className="general_title">일반 분리배출</p>
              <img src="img/general.png" />
              <div className="general_texts">
                <p className="general_text">
                  재질 혼합으로
                  <br />
                  품질 저하
                </p>
                <p className="general_text">
                  오염 및 분류 실수로
                  <br />
                  선별 난항
                </p>
                <p className="general_text">
                  노끈, 화분 등<br />
                  낮은 가치로 변환
                </p>
                <p className="general_text">배출 후 추적 불가</p>
              </div>
            </div>
            <div className="pickup_box">
              <p className="pickup_title">그린루프 수거</p>
              <img src="img/pickup.png" />
              <div className="pickup_texts">
                <p className="pickup_text">
                  단일 재질 유지로
                  <br />
                  <span>고품질 재생</span>
                </p>
                <p className="pickup_text">
                  정밀 세척 후<br />
                  <span>100% 재활용 성공</span>
                </p>
                <p className="pickup_text">
                  다시{' '}
                  <span>
                    그린루프의
                    <br />새 용기
                  </span>
                  로 탄생
                </p>
                <p className="pickup_text">
                  <span>
                    생산자가
                    <br />
                    끝까지 책임
                  </span>
                  지는 순환
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Product3;
