import React from "react";
import MainTemplate from "../templates/MainTemplate";
import HistorySection from "../organisms/HistoriaSection";
import AboutSection from "../organisms/NostrosSection";
import CompanySection from "../organisms/CompañiaSection";
import DevelopersSection from "../organisms/DesarrolladoresSection";
import CenteredImage from "../atoms/ImagenCentrada";


const NosotrosPage = () => {
  return (
    <MainTemplate>

        <HistorySection />
        <AboutSection />
        <CenteredImage src="https://png.pngtree.com/png-vector/20240829/ourmid/pngtree-delicious-and-testy-cheese-burger-png-image_13659847.png" alt="Hamburguesa" />
        <CompanySection />
        <CenteredImage src="https://media.licdn.com/dms/image/v2/C4E12AQEZFL7jRLSWWw/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1635841658000?e=2147483647&v=beta&t=slFveTOx4F-aBilh7CXbnqu6hlhNYC5H6jcKOklAdNM" alt="emoji" />
        <DevelopersSection />
    
    </MainTemplate>
  );
};

export default NosotrosPage;
