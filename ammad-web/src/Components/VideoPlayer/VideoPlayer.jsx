import React, { useRef, useEffect } from 'react';
import video from '../../Assets/video.mp4'; // Correctly import the video source at the top

const VideoPlayer = ({ playState, setPlayState }) => {
  const videoRef = useRef(null);

  // Use a click handler to close the video player
  const handleClosePlayer = (e) => {
    // Only close if the click is directly on the backdrop
    if (e.target.classList.contains('video-player')) {
      setPlayState(false);
    }
  };

  return (
    <div
      className={`video-player ${playState ? '' : 'hide'}`}
      onClick={handleClosePlayer}
    >
      <video
        ref={videoRef}
        src={video}
        autoPlay
        muted
        controls
        playsInline
        onEnded={() => setPlayState(false)}
      />
    </div>
  );
};

export default VideoPlayer;