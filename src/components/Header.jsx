import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // 화면 크기 변경 감지하여 1024px 이상일 때 메뉴를 닫는 로직
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);

    // 컴포넌트가 언마운트될 때 이벤트 리스너 제거
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <div className="header">
        <div className="center">
          <div className="logo_menu">
            <h1 className="logo">
              <Link to="/">
                <img src="img/logo.png" />
              </Link>
            </h1>
            <ul className="gnb">
              <li className="gnb1">
                <Link to="/company">COMPANY</Link>
              </li>
              <li className="gnb2">
                <Link to="/product">PRODUCT</Link>
              </li>
              <li className="gnb3">
                <Link to="/commitment">COMMITMENT</Link>
              </li>
              <li className="gnb4">
                <Link to="/impact">IMPACT</Link>
              </li>
            </ul>
          </div>
          <div className="hamburger" onClick={toggleMenu}>
            <img src="img/hamburger.png"></img>
          </div>
        </div>
        <div className="m-gnb" style={{ right: isMenuOpen ? '0' : '-100%' }}>
          <div className="cancle" onClick={toggleMenu}>
            <img src="img/x.png"></img>
          </div>
          <ul className="ham-menu">
            <li className="ham1">
              <Link to="/company" onClick={toggleMenu}>
                COMPANY
              </Link>
            </li>
            <span className="ham_bar"></span>
            <li className="ham2">
              <Link to="/product" onClick={toggleMenu}>
                PRODUCT
              </Link>
            </li>
            <span className="ham_bar"></span>
            <li className="ham3">
              <Link to="/commitment" onClick={toggleMenu}>
                COMMITMENT
              </Link>
            </li>
            <span className="ham_bar"></span>
            <li className="ham4">
              <Link to="/impact" onClick={toggleMenu}>
                IMPACT
              </Link>
            </li>
            <span className="ham_bar"></span>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Header;
