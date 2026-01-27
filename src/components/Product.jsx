import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import Product1 from './Product1';
import Product2 from './Product2';
import Product3 from './Product3';
import Product4 from './Product4';
import Product5 from './Product5';
import './sideScroll.css';

function Product() {
  const [active, setActive] = useState('');

  // 1. 각 파일(구역)에 대한 Ref 생성
  const c1Ref = useRef(null); // Product1.jsx
  const c2Ref = useRef(null); // Product2.jsx
  const c3Ref = useRef(null); // Product3.jsx
  const c4Ref = useRef(null); // Product4.jsx
  const c5Ref = useRef(null); // Product5.jsx

  // 2. 각 구역을 감지할 Observer 생성
  const { ref: v1, inView: in1 } = useInView({ threshold: 0.2 });
  const { ref: v2, inView: in2 } = useInView({ threshold: 0.2 });
  const { ref: v3, inView: in3 } = useInView({ threshold: 0.2 });
  const { ref: v4, inView: in4 } = useInView({ threshold: 0.2 });
  const { ref: v5, inView: in5 } = useInView({ threshold: 0.2 });

  // 3. 현재 보이는 구역에 따라 active 상태 업데이트
  useEffect(() => {
    // 스크롤 시 정확한 활성화를 위해 화면 하단 구역부터 확인
    if (in5) setActive('c5');
    else if (in4) setActive('c4');
    else if (in3) setActive('c3');
    else if (in2) setActive('c2');
    else if (in1) setActive('c1');
  }, [in1, in2, in3, in4, in5]);

  // 4. 클릭 시 해당 구역으로 부드럽게 스크롤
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
          <span className="nav-text">소재혁신</span>
        </div>
        <div
          className={`nav-item ${active === 'c2' ? 'active' : ''}`}
          onClick={() => scrollTo(c2Ref)}
        >
          <div className="circle-dot"></div>
          <span className="nav-text">제품 라인업</span>
        </div>
        <div
          className={`nav-item ${active === 'c3' ? 'active' : ''}`}
          onClick={() => scrollTo(c3Ref)}
        >
          <div className="circle-dot"></div>
          <span className="nav-text">용기 수거</span>
        </div>
        <div
          className={`nav-item ${active === 'c4' ? 'active' : ''}`}
          onClick={() => scrollTo(c4Ref)}
        >
          <div className="circle-dot"></div>
          <span className="nav-text">배출가이드</span>
        </div>
        <div
          className={`nav-item ${active === 'c5' ? 'active' : ''}`}
          onClick={() => scrollTo(c5Ref)}
        >
          <div className="circle-dot"></div>
          <span className="nav-text">완충제 처리</span>
        </div>
        <div className="nav-item top-btn" onClick={scrollToTop}>
          <div className="circle-dot">↑</div>
        </div>
      </nav>

      <Product1 scrollRef={c1Ref} viewRef={v1} />
      <Product2 scrollRef={c2Ref} viewRef={v2} />
      <Product3 scrollRef={c3Ref} viewRef={v3} />
      <Product4 scrollRef={c4Ref} viewRef={v4} />
      <Product5 scrollRef={c5Ref} viewRef={v5} />
    </>
  );
}

export default Product;
