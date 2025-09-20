import { useEffect, useRef } from "react";
import "../styles/Direction.css";

const Direction = () => {
  const mapRef = useRef(null);

  useEffect(() => {
    // script에 새로운 <script> 요소 객체가 할당됨
    const script = document.createElement("script");
    script.src =
      "https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=3t1z64uoyh";
    script.async = true;
    script.onload = () => {
      const map = new window.naver.maps.Map(mapRef.current, {
        center: new window.naver.maps.LatLng(37.5796, 126.977),
        zoom: 14,
      });

      new window.naver.maps.Marker({
        position: new window.naver.maps.LatLng(37.5796, 126.977),
        map,
      });
    };

    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <>
      <div className="group">
        <div className="group_name">A 그룹</div>
        <div className="group_info">
          <div className="group_address">서울특별시 종로구 사직로 161</div>
          <div className="group_contact">☎ 02-1111-2222</div>
        </div>
      </div>
      <div
        className="map"
        ref={mapRef}
        style={{ width: "100%", height: "400px" }}
      ></div>
    </>
  );
};

export default Direction;
