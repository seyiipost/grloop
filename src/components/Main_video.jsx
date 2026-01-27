import "./Main_video.css";

function Main_video() {
  return (
    <div className='Video-section'>
      <video
        className='vid-bg'
        src='/videos/Forest.mp4'
        loop
        autoPlay
        muted
        playsInline
      />
    </div>
  );
}

export default Main_video;
