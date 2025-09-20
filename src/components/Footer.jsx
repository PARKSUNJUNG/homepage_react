import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer>
      <div className="footer_common">
        <p className="policy">
          <span className="privacy_policy">개인정보처리방침</span>
          <span className="credit_policy">신용정보활용체제</span>
        </p>
        <p className="info">
          <span className="address">서울특별시 종로구 사직로 161</span>
          <span className="phone">☎ 02-1111-2222</span>
        </p>
        <p className="copyright">Copyright c 2025 Sunny. All rights reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
