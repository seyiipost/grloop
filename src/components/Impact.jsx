import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import Impact1 from './Impact1';
import Impact2 from './Impact2';
import './sideScroll.css';

function Impact() {
  const [active, setActive] = useState('');

  // 1. 각 구역에 대한 Ref 생성
  const c1Ref = useRef(null); // Join The Circle (Impact1)
  const c2Ref = useRef(null); // Challenge (Impact2)
  const c3Ref = useRef(null); // News (Impact2)

  // 2. 각 구역을 감지할 Observer 생성
  const { ref: v1, inView: in1 } = useInView({ threshold: 0.2 });
  const { ref: v2, inView: in2 } = useInView({ threshold: 0.2 });
  const { ref: v3, inView: in3 } = useInView({ threshold: 0.2 });

  // 3. 현재 보이는 구역에 따라 active 상태 업데이트
  useEffect(() => {
    if (in3) setActive('c3');
    else if (in2) setActive('c2');
    else if (in1) setActive('c1');
  }, [in1, in2, in3]);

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
          <span className="nav-text">Join The Circle</span>
        </div>
        <div
          className={`nav-item ${active === 'c2' ? 'active' : ''}`}
          onClick={() => scrollTo(c2Ref)}
        >
          <div className="circle-dot"></div>
          <span className="nav-text">Challenge</span>
        </div>
        <div
          className={`nav-item ${active === 'c3' ? 'active' : ''}`}
          onClick={() => scrollTo(c3Ref)}
        >
          <div className="circle-dot"></div>
          <span className="nav-text">News</span>
        </div>

        {/* ★ 4. 새롭게 추가되는 최상단 이동 버튼 ★ */}
        <div className="nav-item top-btn" onClick={scrollToTop}>
          <div className="circle-dot">↑</div>
          {/* <span className="nav-text"></span> */}
        </div>
      </nav>

      <Impact1 scrollRefs={{ p1Ref: c1Ref }} viewRefs={{ p1ViewRef: v1 }} />
      <Impact2
        scrollRefs={{ p2Ref: c2Ref, p3Ref: c3Ref }}
        viewRefs={{ p2ViewRef: v2, p3ViewRef: v3 }}
      />
    </>
  );
}

export default Impact;
