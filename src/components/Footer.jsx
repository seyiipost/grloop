import './Footer.css';

function Footer() {
  return (
    <>
      <div id="footer">
        <div className="footer-wrap">
          <div className="footer-left">
            <h2>고객센터 &gt;</h2>
            <p className="tel">1234-5678 09:00 ~ 18:00</p>
            <p className="desc">
              평일 : 전체 문의 상담
              <br />
              토요일, 공휴일, 일요일 : 휴무
            </p>
            <div className="footer-btns">
              <a href="#" className="btn">
                카톡 상담 (평일 09:00 ~ 18:00)
              </a>
              <a href="#" className="btn">
                이메일 문의
              </a>
            </div>
          </div>

          <div className="footer-right-container">
            <div className="footer-mid">
              <div className="menu-col">
                <a href="#">회사소개</a>
                <a href="#">채용정보</a>
                <a href="#">이용약관</a>
                <a href="#">개인정보 처리방침</a>
              </div>
              <div className="menu-col">
                <a href="#">제휴/광고 문의</a>
                <a href="#">고객의 소리</a>
              </div>
            </div>

            <div className="footer-right">
              <div className="footer-rg-top">
                <p>
                  (주)그린루프 | 대표이사 Lukas Weber | 서울 서초구 12동 345타워
                  6층
                </p>
                <p>greenloop@greenloop.com | 사업자등록번호 123-45-67890</p>
                <p>통신판매업신고번호 제2025-서울서초-1234호</p>
              </div>
              <div className="footer-rg-bottom">
                <div className="sns-icons">
                  <a href="#">
                    <img src="img/youtube.svg" alt="youtube" />
                  </a>
                  <a href="#">
                    <img src="img/insta.svg" alt="insta" />
                  </a>
                  <a href="#">
                    <img src="img/facebook.svg" alt="facebook" />
                  </a>
                </div>
                <p className="copy">
                  Copyright 2025. greenloop, Co., Ltd. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
