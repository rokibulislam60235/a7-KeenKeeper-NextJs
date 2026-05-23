import Image from "next/image";
import HeroBannerPage from "./herobanner/page";
import KinshipPage from "./kinships/page";

export default function Home() {
  return (
    <div>
      <main>
        
          <HeroBannerPage/>
          <KinshipPage/>
          
        
      </main>
    </div>
  );
}
