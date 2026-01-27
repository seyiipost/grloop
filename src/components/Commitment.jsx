import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import Commitment1 from './Commitment1';
import Commitment2 from './Commitment2';
import './sideScroll.css';

function Commitment() {
  const [active, setActive] = useState('');

  // 1. 각 구역에 대한 Ref 생성
  const c1Ref = useRef(null); // Environment
  const c2Ref = useRef(null); // Social
  const c3Ref = useRef(null); // Governance
  const c4Ref = useRef(null); // ESG 평가/보고서

  // 2. 각 구역을 감지할 Observer 생성
  const { ref: v1, inView: in1 } = useInView({ threshold: 0.2 });
  const { ref: v2, inView: in2 } = useInView({ threshold: 0.2 });
  const { ref: v3, inView: in3 } = useInView({ threshold: 0.2 });
  const { ref: v4, inView: in4 } = useInView({ threshold: 0.2 });

  // 3. 현재 보이는 구역에 따라 active 상태 업데이트
  useEffect(() => {
    if (in4) setActive('c4');
    else if (in3) setActive('c3');
    else if (in2) setActive('c2');
    else if (in1) setActive('c1');
  }, [in1, in2, in3, in4]);

  // 4. 클릭 시 해당 구역으로 스크롤
  const scrollTo = (target) => {
    target.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // 5. 최상단으로 이동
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
          <span className="nav-text">Environment</span>
        </div>
        <div
          className={`nav-item ${active === 'c2' ? 'active' : ''}`}
          onClick={() => scrollTo(c2Ref)}
        >
          <div className="circle-dot"></div>
          <span className="nav-text">Social</span>
        </div>
        <div
          className={`nav-item ${active === 'c3' ? 'active' : ''}`}
          onClick={() => scrollTo(c3Ref)}
        >
          <div className="circle-dot"></div>
          <span className="nav-text">Governance</span>
        </div>
        <div
          className={`nav-item ${active === 'c4' ? 'active' : ''}`}
          onClick={() => scrollTo(c4Ref)}
        >
          <div className="circle-dot"></div>
          <span className="nav-text">ESG평가/보고서</span>
        </div>

        {/* ★ 4. 새롭게 추가되는 최상단 이동 버튼 ★ */}
        <div className="nav-item top-btn" onClick={scrollToTop}>
          <div className="circle-dot">↑</div>
        </div>
      </nav>
      <Commitment1
        scrollRefs={{ p1Ref: c1Ref, p2Ref: c2Ref, p3Ref: c3Ref }}
        viewRefs={{ p1ViewRef: v1, p2ViewRef: v2, p3ViewRef: v3 }}
      />
      <Commitment2 scrollRefs={{ p4Ref: c4Ref }} viewRefs={{ p4ViewRef: v4 }} />
    </>
  );
}

export default Commitment;
