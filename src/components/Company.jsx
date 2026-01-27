import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';

import Company_1 from './Company_1';
import Company_2 from './Company_2';
import Company_3 from './Company_3';
import Company_4 from './Company_4';
import './Company.css';
import './sideScroll.css';

function Company() {
  const [active, setActive] = useState(''); // 초기값은 비워둠

  // 1. 모든 구역의 이름표(Ref) 생성
  const c1Ref = useRef(null); // Greeting (Company_1)
  const c2Ref = useRef(null); // Vision (Company_1)
  const c3Ref = useRef(null); // Philosophy (Company_2)
  const c4Ref = useRef(null); // Principles (Company_3)
  const c5Ref = useRef(null); // Core Values (Company_3)
  const c6Ref = useRef(null); // History (Company_4)

  const { ref: v1, inView: in1 } = useInView({ threshold: 0.2 });
  const { ref: v2, inView: in2 } = useInView({ threshold: 0.2 });
  const { ref: v3, inView: in3 } = useInView({ threshold: 0.2 });
  const { ref: v4, inView: in4 } = useInView({ threshold: 0.2 });
  const { ref: v5, inView: in5 } = useInView({ threshold: 0.2 });
  const { ref: v6, inView: in6 } = useInView({ threshold: 0.2 });

  // 3. 현재 보고 있는 구역 업데이트
  useEffect(() => {
    // 화면 하단 구역부터 확인해야 스크롤 시 더 정확하게 활성화됩니다.
    if (in6) setActive('c6');
    else if (in5) setActive('c5');
    else if (in4) setActive('c4');
    else if (in3) setActive('c3');
    else if (in2) setActive('c2');
    else if (in1) setActive('c1');
  }, [in1, in2, in3, in4, in5, in6]);

  // 4. 클릭 시 부드럽게 이동
  const scrollTo = (target) => {
    target.current?.scrollIntoView({ behavior: 'smooth' });
  };
  // 5. 클릭 시 최상단 이동
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* 우측 도트 메뉴 */}
      <nav className="side-nav">
        <div
          className={`nav-item ${active === 'c1' ? 'active' : ''}`}
          onClick={() => scrollTo(c1Ref)}
        >
          <div className="circle-dot"></div>
          <span className="nav-text">Greeting</span>
        </div>
        <div
          className={`nav-item ${active === 'c2' ? 'active' : ''}`}
          onClick={() => scrollTo(c2Ref)}
        >
          <div className="circle-dot"></div>
          <span className="nav-text">Vision</span>
        </div>
        <div
          className={`nav-item ${active === 'c3' ? 'active' : ''}`}
          onClick={() => scrollTo(c3Ref)}
        >
          <div className="circle-dot"></div>
          <span className="nav-text">Philosophy</span>
        </div>
        <div
          className={`nav-item ${active === 'c4' ? 'active' : ''}`}
          onClick={() => scrollTo(c4Ref)}
        >
          <div className="circle-dot"></div>
          <span className="nav-text">Principles</span>
        </div>

        <div
          className={`nav-item ${active === 'c5' ? 'active' : ''}`}
          onClick={() => scrollTo(c5Ref)}
        >
          <div className="circle-dot"></div>
          <span className="nav-text">Core Values</span>
        </div>

        <div
          className={`nav-item ${active === 'c6' ? 'active' : ''}`}
          onClick={() => scrollTo(c6Ref)}
        >
          <div className="circle-dot"></div>
          <span className="nav-text">History</span>
        </div>

        {/* ★ 4. 새롭게 추가되는 최상단 이동 버튼 ★ */}
        <div className="nav-item top-btn" onClick={scrollToTop}>
          <div className="circle-dot">↑</div>
          {/* <span className="nav-text"></span> */}
        </div>
      </nav>

      <Company_1
        scrollRefs={{ p1Ref: c1Ref, p2Ref: c2Ref }}
        viewRefs={{ p1ViewRef: v1, p2ViewRef: v2 }}
      />
      <Company_2 scrollRefs={{ p3Ref: c3Ref }} viewRefs={{ p3ViewRef: v3 }} />
      <Company_3
        scrollRefs={{ p4Ref: c4Ref, p5Ref: c5Ref }}
        viewRefs={{ p4ViewRef: v4, p5ViewRef: v5 }}
      />
      <Company_4 scrollRefs={{ p6Ref: c6Ref }} viewRefs={{ p6ViewRef: v6 }} />
    </>
  );
}

export default Company;
