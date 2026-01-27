import { useState, useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import Main_video from "./Main_video";
import Main_cont1 from "./Main_cont1";
import Main_cont2 from "./Main_cont2";
import Main_cont3 from "./Main_cont3";
import Main_cont4 from "./Main_cont4";
import "./sideScroll.css";

function Main() {
  const [active, setActive] = useState(""); // 초기값은 비워둠

  // 1. 모든 구역의 이름표(Ref) 생성
  const c1Ref = useRef(null); // Company (Main_cont1)
  const c2Ref = useRef(null); // Product (Main_cont1)
  const c3Ref = useRef(null); // Commitment (Main_cont2)
  const c4Ref = useRef(null); // Impact (Main_cont2)
  const c5Ref = useRef(null); // We,Do (Main_cont3)
  const c6Ref = useRef(null); // News (Main_cont4) - 메뉴에는 없음

  // 2. 모든 구역의 감시 카메라 생성
  const { ref: v1, inView: in1 } = useInView({ threshold: 0.2 });
  const { ref: v2, inView: in2 } = useInView({ threshold: 0.2 });
  const { ref: v3, inView: in3 } = useInView({ threshold: 0.2 });
  const { ref: v4, inView: in4 } = useInView({ threshold: 0.2 });
  const { ref: v5, inView: in5 } = useInView({ threshold: 0.2 });
  const { ref: v6, inView: in6 } = useInView({ threshold: 0.2 });

  // 3. 현재 보고 있는 구역 업데이트
  useEffect(() => {
    // 화면 하단 구역부터 확인해야 스크롤 시 더 정확하게 활성화됩니다.
    if (in6) setActive("c6"); // 뉴스는 메뉴에 없으므로 active 없음
    else if (in5) setActive("c5");
    else if (in4) setActive("c4");
    else if (in3) setActive("c3");
    else if (in2) setActive("c2");
    else if (in1) setActive("c1");
  }, [in1, in2, in3, in4, in5, in6]);

  // 4. 클릭 시 부드럽게 이동
  const scrollTo = (target) => {
    target.current?.scrollIntoView({ behavior: "smooth" });
  };
  // 5. 클릭 시 최상단 이동
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* 우측 도트 메뉴 */}
      <nav className='side-nav'>
        <div
          className={`nav-item ${active === "c1" ? "active" : ""}`}
          onClick={() => scrollTo(c1Ref)}
        >
          <div className='circle-dot'></div>
          <span className='nav-text'>Company</span>
        </div>
        <div
          className={`nav-item ${active === "c2" ? "active" : ""}`}
          onClick={() => scrollTo(c2Ref)}
        >
          <div className='circle-dot'></div>
          <span className='nav-text'>Product</span>
        </div>
        <div
          className={`nav-item ${active === "c3" ? "active" : ""}`}
          onClick={() => scrollTo(c3Ref)}
        >
          <div className='circle-dot'></div>
          <span className='nav-text'>Commitment</span>
        </div>
        <div
          className={`nav-item ${active === "c4" ? "active" : ""}`}
          onClick={() => scrollTo(c4Ref)}
        >
          <div className='circle-dot'></div>
          <span className='nav-text'>Impact</span>
        </div>

        <div
          className={`nav-item ${active === "c5" ? "active" : ""}`}
          onClick={() => scrollTo(c5Ref)}
        >
          <div className='circle-dot'></div>
          <span className='nav-text'>We,Do</span>
        </div>

        <div
          className={`nav-item ${active === "c6" ? "active" : ""}`}
          onClick={() => scrollTo(c6Ref)}
        >
          <div className='circle-dot'></div>
          <span className='nav-text'>News</span>
        </div>

        {/* ★ 4. 새롭게 추가되는 최상단 이동 버튼 ★ */}
        <div className='nav-item top-btn' onClick={scrollToTop}>
          <div className='circle-dot'>↑</div>
          {/* <span className="nav-text"></span> */}
        </div>
      </nav>

      <Main_video></Main_video>
      <Main_cont1
        scrollRefs={{ p1Ref: c1Ref, p2Ref: c2Ref }}
        viewRefs={{ p1ViewRef: v1, p2ViewRef: v2 }}
      />
      <Main_cont2
        scrollRefs={{ p3Ref: c3Ref, p4Ref: c4Ref }}
        viewRefs={{ p3ViewRef: v3, p4ViewRef: v4 }}
      />
      <Main_cont3 scrollRefs={{ p5Ref: c5Ref }} viewRefs={{ p5ViewRef: v5 }} />
      <Main_cont4 scrollRefs={{ p6Ref: c6Ref }} viewRefs={{ p6ViewRef: v6 }} />
    </>
  );
}

export default Main;
