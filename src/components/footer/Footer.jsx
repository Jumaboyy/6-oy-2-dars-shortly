import "./Footer.css"

function Footer() {
  return (
    <footer className="my-footer">
      <div className="footer1 contaier">
        <div className="footer-logo"><h2>Shortly</h2></div>
        <div className="footer-div">
          <ul className="footer-ul">
            <li><a className="footer-li1" href="#">Features</a></li>
            <li><a className="footer-li" href="#">Link Shortening</a></li>
            <li><a className="footer-li" href="#">Branded Links</a></li>
            <li><a className="footer-li" href="#">Analytics</a></li>
          </ul>

          <ul className="footer-ul">
            <li><a className="footer-li1" href="#">Resources</a></li>
            <li><a className="footer-li" href="#">Blog</a></li>
            <li><a className="footer-li" href="#">Developers</a></li>
            <li><a className="footer-li" href="#">Support</a></li>
          </ul>

          <ul className="footer-ul">
            <li><a className="footer-li1" href="#">Company</a></li>
            <li><a className="footer-li" href="#">About</a></li>
            <li><a className="footer-li" href="#">Our Team</a></li>
            <li><a className="footer-li" href="#">Careers</a></li>
            <li><a className="footer-li" href="#">Contact</a></li>
          </ul>

          <ul className="footer-tarmoq">
            <li><img src="/image/facebook.svg" alt="facebook" /></li>
            <li><img src="/image/tvitter.svg" alt="twitter" /></li>
            <li><img src="/image/ppp.svg" alt="pinterest" /></li>
            <li><img src="/image/insta.svg" alt="instagram" /></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
