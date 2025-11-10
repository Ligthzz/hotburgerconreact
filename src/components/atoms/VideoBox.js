import React from "react";

const VideoBox = ({ src }) => (
  <div className="video-box position-relative">
    <iframe
      width="100%"
      height="400"
      src={src}
      title="YouTube video player"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    ></iframe>
  </div>
);

export default VideoBox;
