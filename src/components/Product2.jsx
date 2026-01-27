import './Product2.css';

function Product2({ scrollRef, viewRef }) {
  return (
    <>
      <div
        className="Product2" /* 2번구역 */
        ref={(el) => {
          if (scrollRef) scrollRef.current = el;
          if (viewRef) viewRef(el);
        }}
      >
        <div className="center">
          <div className="title category">
            <p className="title1">그린루프의 지속 가능한 제품군</p>
            <p className="title2">Product Lineup</p>
            <p className="title3">
              생활 필수품의 기능을 충실히 담으면서도,
              <br className="Sm_br" />
              버섯 균사체와 단일 소재 공법으로
              <br className="Tab_br" />
              환경 부담을 최소화한 라인업입니다.
            </p>
          </div>
          <div className="category_boxes">
            <div className="category_box1 box1">
              <div className="category_img_box">
                <img className="category_img" src="img/lineup1.jpg"></img>
              </div>
              <p className="category_title">Skincare</p>
              <p className="category_text">
                피부와 토양에 남김없이
                <br />
                흡수되는 순수 포뮬러
              </p>
              <p className="category_button">Learn More</p>
            </div>
            <div className="category_box1 box2">
              <div className="category_img_box">
                <img className="category_img" src="img/lineup2.jpg"></img>
              </div>
              <p className="category_title">Hair & Body</p>
              <p className="category_text">
                매일의 세정 시간을 자연의
                <br />
                흐름으로 바꾸는 경험
              </p>
              <p className="category_button">Learn More</p>
            </div>
            <div className="category_box1 box3">
              <div className="category_img_box">
                <img className="category_img" src="img/lineup3.jpg"></img>
              </div>
              <p className="category_title">Kitchen</p>
              <p className="category_text">
                가장 깨끗해야 할 공간을
                <br />
                위한 무해하고 정직한 도구
              </p>
              <p className="category_button">Learn More</p>
            </div>
            <div className="category_box1 box4">
              <div className="category_img_box">
                <img className="category_img" src="img/lineup4.jpg"></img>
              </div>
              <p className="category_title">Living</p>
              <p className="category_text">
                공간의 분위기를 채우는
                <br />
                지속 가능한 라이프 오브제
              </p>
              <p className="category_button">Learn More</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Product2;
