import React from "react";

function Footer() {
  return (
    <>
      {/* footer */}
     <footer className="footer" style={{ marginTop: '170px' }}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="top-footer wow fadeInDown">
                <div className="top-footer-left">
                  <div className="logo-footer">
                    <a href="index.html">
                      <img src="/icon/logo-light.png" alt="images" />
                    </a>
                  </div>
                </div>
                <div className="top-footer-right">
                  <div className="footer-contact-info">
                    <div className="footer-info-item">
                      <div className="location">
                        <div className="icon-location"></div>
                        <div className="content-location">
                          <div className="heading-16px-rubik">
                            66 broklyant, new York India 3269 road.
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="footer-info-item">
                      <div className="phone-call">
                        <div className="icon-phone-call"></div>
                        <div className="content-phone-call">
                          <div className="heading-16px-rubik">012 345 678 9101</div>
                          <div className="heading-16px-rubik">012 345 678 9101</div>
                        </div>
                      </div>
                    </div>
                    <div className="footer-info-items">
                      <div className="email">
                        <div className="icon-email"></div>
                        <div className="content-email">
                          <div className="heading-16px-rubik">yourmail.@gmail.com</div>
                          <div className="heading-16px-rubik">yourgmail.@gmail.com</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="list-footer wow fadeInUp">
                <div className="footer-item">
                  <div className="widgets-about padding-top-listfooter">
                    <p className="heading-jost-20px">About Us</p>
                    <p className="text-decs">
                      Lorem Ipsum simply dummy text available in market the printing text, MORE...
                    </p>
                    <ul className="widgets-nav-social">
                      <li><a href="#"><i className="fa fa-facebook" aria-hidden="true"></i></a></li>
                      <li><a href="#"><i className="fa fa-twitter" aria-hidden="true"></i></a></li>
                      <li><a href="#"><i className="fa fa-instagram" aria-hidden="true"></i></a></li>
                      <li><a href="#"><i className="fa fa-linkedin-square" aria-hidden="true"></i></a></li>
                    </ul>
                  </div>
                </div>

                <div className="footer-item">
                  <div className="widgets-menu-1 padding-top-listfooter">
                    <p className="heading-jost-20px">Explore</p>
                    <ul className="list-menu-1 text-decs link-style4">
                      <li><a href="services.html">Brangding Design</a></li>
                      <li><a href="services.html">Ui/ux Designing</a></li>
                      <li><a href="services.html">Maek Elements</a></li>
                      <li><a href="services.html">Graphics Design</a></li>
                    </ul>
                  </div>
                </div>

                <div className="footer-item padding-top-listfooter">
                  <div className="widgets-menu-2">
                    <p className="heading-jost-20px">Recent Post</p>
                    <ul className="list-menu-2 text-decs link-style4">
                      <li>
                        <h3 className="heading-menu2">
                          <a href="blog-detail.html">Bigg Ideas Of Business branding Info.</a>
                        </h3>
                        <span className="post-date">
                          <span className="entry-date">December 7, 2021</span>
                        </span>
                      </li>
                      <li>
                        <h3 className="heading-menu2">
                          <a href="blog-detail.html">Bigg Ideas Business branding Info.</a>
                        </h3>
                        <span className="post-date">
                          <span className="entry-date">December 7, 2021</span>
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="footer-item padding-top-listfooter">
                  <div className="widgets-subcribes">
                    <p className="heading-jost-20px">Newslatter</p>
                    <p className="text-decs">
                      Lorem Ipsum is simply dummy text of in market the printing typesetting.
                    </p>
                    <div className="widgets-input-subcribes">
                      <form method="post" className="form-subcribe">
                        <input
                          type="email"
                          name="email"
                          className="widgets-text-input"
                          placeholder="Email Address"
                          required
                        />
                        <button type="submit" className="fa fa-envelope"></button>
                      </form>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="copyright link-style4">
                  <p className="copyright-text">
                    copyright 2021 by themesflat
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      {/* / footer */}
    </>
  );
}

export default Footer;
