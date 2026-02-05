import React, { useState, useEffect } from "react";
import "./Main_cont1.css";

const Main_cont1 = ({ scrollRefs, viewRefs }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // 슬라이드 이미지 배열
  const slides = [
    `${import.meta.env.BASE_URL}img/product1.jpg`,
    `${import.meta.env.BASE_URL}img/product2.jpg`,
    `${import.meta.env.BASE_URL}img/product3.jpg`,
    `${import.meta.env.BASE_URL}img/product4.jpg`,
  ];

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      handleNextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [currentSlide, isPaused]);

  return (
    <>
      <div id='container'>
        <div
          ref={(el) => {
            if (scrollRefs?.p1Ref) scrollRefs.p1Ref.current = el;
            if (viewRefs?.p1ViewRef) viewRefs.p1ViewRef(el);
          }}
        >
          <div className='slogan' data-aos='fade-up'>
            <img src={`${import.meta.env.BASE_URL}img/slogan.svg`} alt='슬로건' />
          </div>

          <div className='section-1' data-aos='fade-up'>
            <h2 data-aos='fade-up'>Think Earth, Live Better</h2>
            <p data-aos='fade-up'>
              지구를 생각하는 일이
              <br />
              나와 내 가족을 지키는 일이 되도록 만듭니다.
            </p>
          </div>

          <div className='card-container' data-aos='fade-up'>
            <div className='card card-1'>
              <img src={`${import.meta.env.BASE_URL}img/fromstart.png`} />
              <span>FROM START</span>
              <p>
                시작 부터 끝<br /> 모든 과정을
                <br /> 올바르게.
              </p>
            </div>
            <div className='card card-2'>
              <img src={`${import.meta.env.BASE_URL}img/to_retun.png`} />
              <span className='to-r'>TO RETURN</span>
              <p>
                지속가능한
                <br /> 선순환을
                <br /> 목표로.
              </p>
            </div>
            <div className='card card-3'>
              <img src={`${import.meta.env.BASE_URL}img/bydesign.png`} />
              <span>BY DESIGN</span>
              <p>
                일상의
                <br /> 즐거움까지
                <br /> 담아내는
                <br /> 디자인.
              </p>
            </div>
          </div>
        </div>

        <div
          className='section-2'
          ref={(el) => {
            if (scrollRefs?.p2Ref) scrollRefs.p2Ref.current = el;
            if (viewRefs?.p2ViewRef) viewRefs.p2ViewRef(el);
          }}
        >
          <div className='section-content' data-aos='fade-up'>
            <h2 data-aos='fade-up'>Design, for Next</h2>
            <p data-aos='fade-up'>
              순환을 고려하여 설계하며 <br />
              지속 가능한 내일을 준비합니다.
            </p>
            <div className='signature-loop' data-aos='fade-up'>
              " Our Signature Loop "
            </div>

            <div
              className='product-showcase'
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              data-aos='fade-up'
            >
              <img
                src={slides[currentSlide]}
                alt={`Green Loop Product ${currentSlide + 1}`}
              />

              <div className='carousel-arrows'>
                <button
                  className='arrow-left'
                  onClick={handlePrevSlide}
                  aria-label='이전 슬라이드'
                >
                  &lt;
                </button>
                <button
                  className='arrow-right'
                  onClick={handleNextSlide}
                  aria-label='다음 슬라이드'
                >
                  &gt;
                </button>
              </div>

              <div className='carousel-indicators'>
                {slides.map((_, index) => (
                  <button
                    key={index}
                    className={`indicator ${
                      index === currentSlide ? "active" : ""
                    }`}
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`슬라이드 ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            <a href='#'>
              <button className='product-button'>Product &gt;</button>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Main_cont1;