import "./Advanced.css";

function Advanced() {
  return (
    <div className="advan">
      <div className="advanced contaier">
        <div className="advanced-sta">
          <h3 className="advanced-sta-h2">Advanced Statistics</h3>
          <p className="advanced-sta-p">
            Track how your links are performing across the web with <br /> our advanced statistics dashboard.
          </p>
        </div>

        <div className="advenced-wrap">
          <div className="line"></div>
          <ul className="advanced-menyu">
            <li>
              <div className="section1">
                <div className="section1-img">
                  <img src="/image/Combined Shape.svg" alt="" />
                </div>
                <h4 className="section-h4">Brand Recognition</h4>
                <p className="section-p">
                  Boost your brand recognition with each click. Branded links help instil confidence in your content.
                </p>
              </div>
            </li>

            <li>
              <div className="section2">
                <div className="section2-img">
                  <img src="/image/Combined Shape (1).svg" alt="" />
                </div>
                <h4 className="section-h4">Detailed Records</h4>
                <p className="section-p">
                  Gain insights into who is clicking your links and where they engage with your content.
                </p>
              </div>
            </li>

            <li>
              <div className="section3">
                <div className="section3-img">
                  <img src="/image/Shape.svg" alt="" />
                </div>
                <h4 className="section-h4">Fully Customizable</h4>
                <p className="section-p">
                  Improve brand awareness and engagement through customizable links.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Advanced;
