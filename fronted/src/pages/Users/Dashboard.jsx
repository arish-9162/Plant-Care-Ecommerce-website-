import React from 'react';
import { Link } from 'react-router-dom';

function Dashboard() {
  return (
    <>
      <div className="boxed blog">



        <div className="page-title-home2">
          {/* Slider */}
          <div className="container">
            <div className="row">
              <div className="overlay-image"></div>
              <div className="slider-home2">
                <div className="flat-slider clearfix">
                  <div className="rev_slider_wrapper fullwidthbanner-container">
                    <div id="rev-slider1" className="rev_slider fullwidthabanner">
                      <ul>
                        {/* Slide 1 */}
                        <li data-transition="random">
                          <div
                            className="tp-caption tp-resizeme text-one"
                            data-x="['left','left','left','center']"
                            data-hoffset="['9','0','0','0']"
                            data-y="['middle','middle','middle','middle']"
                            data-voffset="['-152','-50','-50','-50']"
                            data-fontsize="['16','0','0','0']"
                            data-lineheight="['20','0','0','0']"
                            data-width="full"
                            data-height="none"
                            data-whitespace="normal"
                            data-transform_idle="o:1;"
                            data-transform_in="y:[100%];opacity:0;s:2000;e:Power4.easeInOut;"
                            data-transform_out="y:[100%];s:1000;e:Power2.easeInOut;"
                            data-mask_in="x:0px;y:[100%];"
                            data-mask_out="x:inherit;y:inherit;"
                            data-start="700"
                            data-responsive_offset="on"
                          >
                            <div style={{ backgroundColor: 'yellow', padding: '20px' }}>
                              <h3 className="sub-title" style={{ color: 'black', zIndex: 99, position: 'relative' }}>
                                MARKETS & RESOURCES
                              </h3>
                            </div>
                          </div>

                          <div
                            className="tp-caption tp-resizeme text-two"
                            data-x="['left','left','left','center']"
                            data-hoffset="['6','-2','10','0']"
                            data-y="['middle','middle','middle','middle']"
                            data-voffset="['-40','-100','-10','0']"
                            data-fontsize="['63','63','63','63']"
                            data-lineheight="['80','80','64','52']"
                            data-width="full"
                            data-height="none"
                            data-whitespace="normal"
                            data-transform_idle="o:1;"
                            data-transform_in="y:[100%];opacity:0;s:2000;e:Power4.easeInOut;"
                            data-transform_out="y:[100%];s:1000;e:Power2.easeInOut;"
                            data-mask_in="x:0px;y:[100%];"
                            data-mask_out="x:inherit;y:inherit;"
                            data-start="700"
                            data-responsive_offset="on"
                          >
                            <div className="title-box">
                              <h1 className="title-slider2">
                                Grow your health <br /> grow a garden
                              </h1>
                            </div>
                          </div>

                          <div
                            className="tp-caption btn-text btn-linear hv-linear-gradient"
                            data-x="['left','left','left','center']"
                            data-hoffset="['10','-3','10','0']"
                            data-y="['middle','middle','middle','middle']"
                            data-voffset="['116','40','180','350']"
                            data-width="full"
                            data-height="none"
                            data-whitespace="normal"
                            data-transform_idle="o:1;"
                            data-transform_in="y:[100%];opacity:0;s:2000;e:Power4.easeInOut;"
                            data-transform_out="y:[100%];s:1000;e:Power2.easeInOut;"
                            data-mask_in="x:0px;y:[100%];"
                            data-mask_out="x:inherit;y:inherit;"
                            data-start="700"
                            data-responsive_offset="on"
                          >
                            <div className="button-box">
                              <div className="button res-btn-slider">
                                <Link to="/contact" className="btn btn-left">
                                  Get A Quote
                                </Link>
                              </div>
                            </div>
                          </div>

                          <div
                            className="tp-caption tp-resizeme image-slider text-right"
                            data-x="['right','right','right','right']"
                            data-hoffset="['-25','-160','-400','-29']"
                            data-y="['center','center','center','center']"
                            data-voffset="['-10','-50','60','-88']"
                            data-width="full"
                            data-height="none"
                            data-whitespace="normal"
                            data-transform_idle="o:1;"
                            data-transform_in="y:0;z:[100%];opacity:0;s:2000;e:Power4.easeInOut;"
                            data-transform_out="y:[100%];s:1000;e:Power2.easeInOut;"
                            data-mask_in="x:[100%];y:0px;"
                            data-mask_out="x:inherit;y:inherit;"
                            data-start="900"
                            data-responsive_offset="on"
                          >
                            <img
                              className="img-slide wow jackInTheBox"
                              data-wow-delay="2500ms"
                              data-wow-duration="3s"
                              src="images/home/slidehome2.png"
                              alt="slider"
                            />
                          </div>
                        </li>
                        {/* /End Slide 1 */}
                      </ul>
                    </div>
                  </div>
                </div>
                {/* flat-slider */}
              </div>
            </div>
          </div>

          {/* Features Section */}
          <section className="features-home2">
            <div className="container">
              <div className="row">
                <div className="col-md-12">
                  <div className="features-home2-box wow fadeInUp">
                    <div className="features-left link-style2">
                      <h2 className="title-main">A step towards less pollution</h2>
                      <Link to="#" className="title-main heading2">(643)911-1633</Link>
                    </div>
                    <div className="features-right">
                      <p className="section-desc">
                        The quick, brown fox jumps over a lazy dog. DJs flock by
                        when MTV ax quiz prog. Junk MTV quiz graced by fox whelps.
                        Bawds jog, flick quartz, vex nymphs. Waltz, bad nymph, for
                        quick jigs vex!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>
        <section className="flat-why-choose-us" style={{ marginTop: '270px' }}>

          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div
                  className="themesflat-spacer clearfix"
                  data-desktop="232"
                  data-mobile="200"
                  data-smobile="300"
                ></div>
                <div className="section-title-box">
                  <h5 className="section-subtitle">WHY CHOOSE US</h5>
                  <h2 className="section-title">Experts Trusted Us</h2>
                </div>
                <div
                  className="themesflat-spacer clearfix"
                  data-desktop="63"
                  data-mobile="60"
                  data-smobile="40"
                ></div>
              </div>
            </div>

            {/* Row with 3 service cards */}
            <div className="row">
              {/* Service Item 1 */}
              <div className="col-md-4">
                <article className="flat-WCU-box grow-up-hover">
                  <div className="WCU-image">
                    <img
                      className="grow-up-hover"
                      src="/images/why-choose-us/artical-post-1.jpg"
                      alt="Landscaping"
                    />
                  </div>
                  <div className="features-box">
                    <span className="tf-icon icon-fruit-box"></span>
                    <div className="content-features">
                      <a href="service-details.html">
                        <h3 className="section-heading-rubik-size20">Landscaping</h3>
                      </a>
                      <h6 className="section-desc">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis at est id leo
                      </h6>
                    </div>
                  </div>
                  <div className="button-read-more link-style2">
                    <a href="service-details.html" className="read-more btn-read-more">
                      Read More
                    </a>
                  </div>
                </article>
              </div>

              {/* Service Item 2 */}
              <div className="col-md-4">
                <article className="flat-WCU-box grow-up-hover">
                  <div className="WCU-image">
                    <img
                      className="grow-up-hover"
                      src="/images/why-choose-us/artical-post-2.jpg"
                      alt="Pruning plants"
                    />
                  </div>
                  <div className="features-box">
                    <span className="tf-icon icon2 icon-hanging-bot"></span>
                    <div className="content-features">
                      <a href="service-details.html">
                        <h3 className="section-heading-rubik-size20">Pruning plants</h3>
                      </a>
                      <h6 className="section-desc">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis at est id leo
                      </h6>
                    </div>
                  </div>
                  <div className="button-read-more link-style2">
                    <a href="service-details.html" className="read-more btn-read-more">
                      Read More
                    </a>
                  </div>
                </article>
              </div>

              {/* Service Item 3 */}
              <div className="col-md-4">
                <article className="flat-WCU-box grow-up-hover">
                  <div className="WCU-image">
                    <img
                      className="grow-up-hover"
                      src="/images/why-choose-us/artical-post-3.jpg"
                      alt="Lawn Maintenance"
                    />
                  </div>
                  <div className="features-box">
                    <span className="tf-icon icon3 icon-spray"></span>
                    <div className="content-features">
                      <a href="service-details.html">
                        <h3 className="section-heading-rubik-size20">Lawn Maintenance</h3>
                      </a>
                      <h6 className="section-desc">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis at est id leo
                      </h6>
                    </div>
                  </div>
                  <div className="button-read-more link-style2">
                    <a href="service-details.html" className="read-more btn-read-more">
                      Read More
                    </a>
                  </div>
                </article>
              </div>
            </div>

            {/* Bottom Spacer */}
            <div className="row">
              <div className="col-md-12">
                <div
                  className="themesflat-spacer clearfix"
                  data-desktop="128"
                  data-mobile="60"
                  data-smobile="60"
                ></div>
              </div>
            </div>
          </div>
        </section>
      </div>

    </>
  );
}

export default Dashboard;
