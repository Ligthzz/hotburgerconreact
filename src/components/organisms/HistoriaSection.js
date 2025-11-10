import React from "react";
import VideoBox from "../atoms/VideoBox";

const HistorySection = () => (
  <section className="escudo-section d-flex align-items-center mb-4">
    <div className="container text-center my-5">
        <h1><strong>Historia de Hot Burguer®</strong></h1>
      <h2 className="section-title text-white mb-4">Conoce nuestra historia</h2>
      <div className="title-underline mb-4"></div>
      <VideoBox src="https://www.youtube.com/embed/P_n5PovggGc" />
    </div>
  </section>
);

export default HistorySection;
