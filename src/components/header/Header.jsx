import "./Header.css";

function Header() {
  return (
    <header className="header contaier">  
      <div className="header-menyu">
        <img className="header-logo" src="/image/Shortly.svg" alt="Shortly" />
        <div>
          <ul className="header-ul">
            <li><a className="header-a" href="#">Features</a></li>
            <li><a className="header-a" href="#">Pricing</a></li>
            <li><a className="header-a" href="#">Resources</a></li>
          </ul>
        </div>
      </div>
      <div className="login">
        <a className="header-a" href="#">Login</a>
        <button className="header-btn">
          <a className="header-sing" href="#">Sign up</a>
        </button>
      </div>
      <div className="group">
        <img src="/image/Group.svg" alt="menu" />
      </div>
    </header>
  );
}

export default Header;
