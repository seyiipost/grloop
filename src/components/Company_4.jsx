import { Autoplay, Navigation, Scrollbar, A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import 'swiper/css/scrollbar';

import './Company_4.css';

function Company_4({ scrollRefs, viewRefs }) {
  return (
    <>
      {/* -------------------------------------------------------------------------- */}
      <div
        id="cont7" /* 6번구역 */
        ref={(el) => {
          if (scrollRefs?.p6Ref) scrollRefs.p6Ref.current = el;
          if (viewRefs?.p6ViewRef) viewRefs.p6ViewRef(el);
        }}
      >
        <h1 className="cont7_main_title">History</h1>
        <p className="cont7_sub_title">
          Building a Sustainable Cycle Since 2011
        </p>
        <div className="cont7_history">
          <div className="history_wrap">
            <Swiper
              modules={[Autoplay, Navigation, Scrollbar, A11y]}
              // spaceBetween={50} 술라이드 화면 사이 여백값
              // slidesPerView={5} 한 화면에 보일 슬라이드 갯수
              autoplay={{ delay: 2000 }} /*슬라이드 자동재생 초수*/
              loop={true} //슬라이드 무한 재생 (첫화면으로 자연스럽게 전환)
              navigation={{
                nextEl: '.R_botten',
                prevEl: '.L_botten',
              }}
              //768 화면 이상
              breakpoints={{
                320: {
                  slidesPerView: 3,
                  // spaceBetween: 14,
                },
                768: {
                  slidesPerView: 3,
                  // spaceBetween: 14,
                },
                1440: {
                  slidesPerView: 5,
                },
              }}
            >
              <SwiperSlide className="history_box">
                <img src="img/icon1.png" alt="2011년도 아이콘" />
                <div className="circle"></div>
                <h3 className="year">2011</h3>
                <p className="history_text">
                  안전한 라이프를 위한 그린루프의 시작 <br />
                  No, 미네랄오일 & 실리콘 - 바디케어 출시 <br />
                  Free 파라벤 & 실리콘 - 로즈케어라인 출시
                </p>
              </SwiperSlide>
              <SwiperSlide className="history_box">
                <img src="img/icon2.png" alt="2012년도 아이콘" />
                <div className="circle"></div>
                <h3 className="year">2012</h3>
                <p className="history_text">
                  기업 부설 연구소 설립 <br />
                  천연 방부제 특허 취득 <br />
                  Free 실리콘 & 설페이트 - 샴푸 출시 <br />
                  Free 합성향 - 페이셜 미스트 출시
                </p>
              </SwiperSlide>
              <SwiperSlide className="history_box">
                <img src="img/icon3.png" alt="2015년도 아이콘" />
                <div className="circle"></div>
                <h3 className="year">2015</h3>
                <p className="history_text">
                  Free PEG & 페녹시에탄올 <br />
                  - 알로에베라 젤 출시 <br />
                  EWG SkinDeep 전성분 등재
                </p>
              </SwiperSlide>
              <SwiperSlide className="history_box">
                <img src="img/icon4.png" alt="2017년도 아이콘" />
                <div className="circle"></div>
                <h3 className="year">2017</h3>
                <p className="history_text">
                  ‘안전한 라이프 챔피언’ 수상 <br />
                  ECOCERT 유기농 화장품 제조 시설 인증 <br />
                  Free 실리콘 → 무기자차 선크림 출시
                </p>
              </SwiperSlide>
              <SwiperSlide className="history_box">
                <img src="img/icon5.png" alt="2020년도 아이콘" />
                <div className="circle"></div>
                <h3 className="year">2020</h3>
                <p className="history_text">
                  Vegan Society 파트너 등록 <br />
                  바디케어 라인, 미국 FDA OTC 등록
                </p>
              </SwiperSlide>
              <SwiperSlide className="history_box">
                <img src="img/icon6.png" alt="2022년도 아이콘" />
                <div className="circle"></div>
                <h3 className="year">2022</h3>
                <p className="history_text">
                  EWG 베스트 홈케어 선정 <br />
                  EWG VERIFIED™ 인증 획득 (33개 품목) <br />
                  Free 향료→ 비건 여성 청결제 출시, <br />
                  수출 판로 전면 중지
                </p>
              </SwiperSlide>
              <SwiperSlide className="history_box">
                <img src="img/icon7.png" alt="2023년도 아이콘" />
                <div className="circle"></div>
                <h3 className="year">2023</h3>
                <p className="history_text">
                  에코 프렌들리 스마트 팩토리 설립 <br />
                  COSMOS 유기농 인증 획득 <br />
                  UN GLOBAL COMPACT 가입
                </p>
              </SwiperSlide>
              <SwiperSlide className="history_box">
                <img src="img/icon8.png" alt="2025년도 아이콘" />
                <div className="circle"></div>
                <h3 className="year">2025</h3>
                <p className="history_text">
                  100% PCR 용기 제품 출시 <br />
                  국내 라이프스타일 브랜드 최초 <br />
                  리필 스테이션 오픈
                </p>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
        <div className="botten_wrap">
          <div className="L_botten">
            <img src="img/L_botten.png" alt="왼쪽 버튼" />
          </div>
          <div className="R_botten">
            <img src="img/R_botten.png" alt="오른쪽 버튼" />
          </div>
        </div>
        <div className="line"></div>
      </div>

      {/* ------------------------------------------------------------------ */}
      <div id="cont8">
        <p className="cont8_text">
          선택은 제품에서 시작되지만, <br />
          기준은 시간이 지나며 만들어집니다. <br />
          Green Loop는 더 나은 선택의 기준을 만듭니다.
        </p>
      </div>
    </>
  );
}
export default Company_4;
