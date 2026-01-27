import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useLayoutEffect } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Main from "./components/Main";
import Topbanner from "./components/Topbanner";
import Company from "./components/Company";
import Commitment from "./components/Commitment";
import Impact from "./components/Impact";
import Product from "./components/Product";

import "./App.css";
import AOS from "aos";
import "aos/dist/aos.css";

// 각 페이지별 Topbanner에 들어갈 데이터
const bannerData = {
  company: {
    mainTitle: "A Standard",
    subTitle: "for Better Choices",
    text: `: 더 나은 선택의 기준`,
    imageSrc: "img/cont1.jpg",
  },
  product: {
    mainTitle: "당신의 손길로 완성하는",
    subTitle: "깨끗한 내일",
    text: `: 일회용 플라스틱 없는 세상을 위한 그린루프의 혁신,\n올바른 배출로 순환의 고리를 함께 이어주세요.`,
    imageSrc: "img/Frame_5.png",
  },
  commitment: {
    mainTitle: "Harmony for a",
    subTitle: "Sustainable Future",
    text: ": 자연과 기업이 함께 숨 쉬는 내일",
    imageSrc: "img/esg_banner_fix.jpg",
  },
  impact: {
    mainTitle: "Nature and",
    subTitle: "People in Harmony",
    text: ": 자연과 사람을 잇는 선순환의 가치",
    imageSrc: "img/impact_banner_des.jpg",
  },
};

// 페이지 이동 시 스크롤을 최상단으로 이동시키는 헬퍼 컴포넌트
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    // 페이지 이동 후 AOS 새로고침
    setTimeout(() => {
      AOS.refresh();
    }, 100);
  }, [pathname]);

  return null;
};

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800, // 애니메이션 지속 시간
      offset: 50, // 요소가 뷰포트에서 얼마나 떨어져있을 때 트리거할지
      easing: "ease-in-out", // 애니메이션 easing
      once: false, // 스크롤 시 한 번만 실행할지 여부 (false면 반복)
      mirror: false, // 스크롤 업 시에도 애니메이션 실행 여부
      anchorPlacement: "top-bottom", // 애니메이션 트리거 위치
      disable: false, // 특정 조건에서 AOS 비활성화
    });

    // 윈도우 리사이즈 시 AOS 새로고침
    window.addEventListener("load", AOS.refresh);

    return () => {
      window.removeEventListener("load", AOS.refresh);
    };
  }, []);

  return (
    <>
      <Header />
      <ScrollToTop />
      <Routes>
        <Route path='/' element={<Main />} />
        <Route
          path='/company'
          element={
            <>
              <Topbanner {...bannerData.company} pageClass='company-banner' />
              <Company />
            </>
          }
        />
        <Route
          path='/product'
          element={
            <>
              <Topbanner {...bannerData.product} pageClass='product-banner' />
              <Product />
            </>
          }
        />
        <Route
          path='/commitment'
          element={
            <>
              <Topbanner
                {...bannerData.commitment}
                pageClass='commitment-banner'
              />
              <Commitment />
            </>
          }
        />
        <Route
          path='/impact'
          element={
            <>
              <Topbanner {...bannerData.impact} pageClass='impact-banner' />
              <Impact />
            </>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
