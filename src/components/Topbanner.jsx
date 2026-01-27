import './Topbanner.css';

function Topbanner({ mainTitle, subTitle, text, imageSrc, pageClass }) {
  return (
    <>
      <div className={`top_banner_container ${pageClass || ''}`}>
        <div className="top_banner_wrap">
          {/* 배경 이미지 영역 */}
          <div className="top_banner_img">
            <img src={imageSrc} alt="Page Banner" />
          </div>

          {/* 텍스트 영역 */}
          <div className="top_text">
            <h1 className="top_main_title">{mainTitle}</h1>
            <h4 className="top_sub_title">{subTitle}</h4>
            <p className="top_text_box">
              {text.split('\n').map((line, index) => (
                <span key={index}>
                  {line}
                  <br />
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Topbanner;
