
import Carousel from 'react-bootstrap/Carousel';

function Home() {

    return (
        <>
            <Carousel data-bs-theme="dark">
                <Carousel.Item>
                    <img
                        className="d-block w-100"
                        src="/images/home/slide1.png"
                        alt="First slide"
                    />
                    <Carousel.Caption>
                        <h5>First slide label</h5>
                        <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <img
                        className="d-block w-100"
                        src="/images/home/slide2.png"
                        alt="Second slide"
                    />
                    <Carousel.Caption>
                        <h5>Second slide label</h5>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <img
                        className="d-block w-100"
                        src="/images/home/slide3.png"
                        alt="Third slide"
                    />
                    <Carousel.Caption>
                        <h5>Third slide label</h5>
                        <p>
                            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
                        </p>
                    </Carousel.Caption>
                </Carousel.Item>
            </Carousel>

            {/* features section */}
            <section className="flat-features mt-5">
                <div className="container-fluid">
                    <div className="row">
                        {/* Card 1 */}
                        <div className="col-lg-3 col-md-6 mb-4">
                            <div className="card h-100 hover-up wow fadeInUp">
                                <div className="card-body text-center">
                                    <span className="tf-icon icon-farming mb-3"></span>
                                    <h5 className="card-title">Landscaping</h5>
                                    <p className="card-text">
                                        Lorem ipsum dolor sit amet, conset etur sadipscing elitr, sed diam noket numy eirmod tempor
                                    </p>
                                    <a href="service-details.html" className="btn btn-primary btn-sm mt-2">Learn More</a>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="col-lg-3 col-md-6 mb-4">
                            <div className="card h-100 hover-up wow fadeInUp">
                                <div className="card-body text-center">
                                    <span className="icon-hand-gloves mb-3" style={{ fontSize: '40px' }}></span>
                                    <h5 className="card-title">Pruning plants</h5>
                                    <p className="card-text">
                                        Lorem ipsum dolor sit amet, conset etur sadipscing elitr, sed diam noket numy eirmod tempor
                                    </p>
                                    <a href="service-details.html" className="btn btn-primary btn-sm mt-2">Learn More</a>
                                </div>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="col-lg-3 col-md-6 mb-4">
                            <div className="card h-100 hover-up wow fadeInUp">
                                <div className="card-body text-center">
                                    <span class="tf-icon icon-fruit-box" style={{ fontSize: '40px' }}></span>
                                    <h5 className="card-title">Lawn Maintenance</h5>
                                    <p className="card-text">
                                        Lorem ipsum dolor sit amet, conset etur sadipscing elitr, sed diam noket numy eirmod tempor
                                    </p>
                                    <a href="service-details.html" className="btn btn-primary btn-sm mt-2">Learn More</a>
                                </div>
                            </div>
                        </div>

                        {/* Card 4 */}
                        <div className="col-lg-3 col-md-6 mb-4">
                            <div className="card h-100 hover-up wow fadeInUp">
                                <div className="card-body text-center">
                                    <span class="tf-icon icon-seed"></span>
                                    <h5 className="card-title">Irrigation & Drainage</h5>
                                    <p className="card-text">
                                        Lorem ipsum dolor sit amet, conset etur sadipscing elitr, sed diam noket numy eirmod tempor
                                    </p>
                                    <a href="service-details.html" className="btn btn-primary btn-sm mt-2">Learn More</a>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            {/* About   Section */}
            <section className="flat-about">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="themesflat-spacer clearfix" data-desktop="121" data-mobile="60" data-smobile="60"></div>
                        </div>

                        <div className="col-lg-6">
                            <div className="about-post center bd-radius-50-image">
                                <img className="main-post-about" src="images/home/the-girl-in-the-glasses.jpg" alt="The Girl in Glasses" />
                                <img className="circel-inside" src="images/home/circle-about.png" alt="Circle Decoration" />

                                <div className="about-count-box themesflat-counter">
                                    <div className="box">
                                        <div className="inner-about-count-box">
                                            <span className="number-count number" data-speed="1500" data-to="20" data-inviewport="yes">20</span>
                                            <div className="caption-number-count">
                                                Years Of Experience
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="about-content">
                                <div className="about-content-title wow fadeInUp">
                                    <div className="section-subtitle">ABOUT US</div>
                                    <div className="section-title">The Best Choice For your Business.</div>
                                    <div className="section-desc">
                                        Lorem Ipsum is simply dummy text of free available market typesetting industry has been the industry's standard dummy text ever. Lorem Ipsum is simply dummy text of free available
                                    </div>
                                </div>

                                <div id="about-box" className="about-desc-box">
                                    <div className="about-desc">
                                        <div className="about-box-nd1 wow fadeInLeft">
                                            <span className="tf-icon icon-Group-660"></span>
                                            <div className="inner-box">
                                                <a href="services.html">
                                                    <h3 className="section-heading-jost-size20 item-1">
                                                        Best UI Designer
                                                    </h3>
                                                </a>
                                                <p className="section-desc">Lorem Ipsum is simply</p>
                                            </div>
                                        </div>

                                        <div className="about-box-nd1 wow fadeInLeft">
                                            <span className="tf-icon icon-Group-661"></span>
                                            <div className="inner-box">
                                                <a href="services.html">
                                                    <h3 className="section-heading-jost-size20 item-2">
                                                        Counter In Work.
                                                    </h3>
                                                </a>
                                                <p className="section-desc">Lorem Ipsum is simply</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="image-desc">
                                        <img className="image" src="images/home/box-flowers-green-garden.jpg" alt="Flowers Green Garden" />
                                    </div>

                                </div>


                            </div>
                        </div>

                    </div>
                </div>
            </section>
            {/* Our Services Section */}
            <section className="flat-services">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="section-title-box">
                                <h4 className="section-subtitle">WHAT WE DO</h4>
                                <h2 className="section-title">What You Can Do<br />with Gettree</h2>
                            </div>
                        </div>

                        <div className="col-md-12">
                            <div className="themesflat-spacer clearfix" data-desktop="67" data-mobile="60" data-smobile="60"></div>
                        </div>

                        {/* Service 1 */}
                        <div className="item-four-column">
                            <div className="our-services-box hover-up-style2 mg-bottom30 wow fadeInDown">
                                <div className="our-services-overlay"></div>
                                <span className="tf-icon icon-size icon-icon-farming-layer">
                                    <span className="path1"></span>
                                    <span className="path2"></span>
                                    <span className="path3"></span>
                                    <span className="path4"></span>
                                    <span className="path5"></span>
                                </span>
                                <div className="content-features">
                                    <a href="service-details.html">
                                        <h3 className="section-heading-jost-size22">Landscaping</h3>
                                    </a>
                                    <p className="section-desc">
                                        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.
                                    </p>
                                    <div className="link2 link-style2">
                                        <a href="service-details.html" className="read-more">Read More</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Service 2 */}
                        <div className="item-four-column">
                            <div className="our-services-box mg-bottom30 wow fadeInUp">
                                <div className="our-services-overlay active"></div>
                                <span className="tf-icon icon-size3 icon-Group-7527">
                                    <span className="path1"></span>
                                    <span className="path2"></span>
                                    <span className="path3"></span>
                                </span>
                                <div className="content-features link-style3">
                                    <a href="service-details.html">
                                        <h3 className="section-heading-jost-size22">Pruning plants</h3>
                                    </a>
                                    <p className="section-desc white">
                                        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.
                                    </p>
                                    <div className="link2 link-style3">
                                        <a href="service-details.html" className="read-more">Read More</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Service 3 */}
                        <div className="item-four-column">
                            <div className="our-services-box hover-up-style2 wow fadeInLeft">
                                <div className="our-services-overlay"></div>
                                <span className="tf-icon icon-size2 icon-Group-7526">
                                    <span className="path1"></span>
                                    <span className="path2"></span>
                                    <span className="path3"></span>
                                    <span className="path4"></span>
                                    <span className="path5"></span>
                                    <span className="path6"></span>
                                </span>
                                <div className="content-features">
                                    <a href="service-details.html">
                                        <h3 className="section-heading-jost-size22">Irrigation & Drainage</h3>
                                    </a>
                                    <p className="section-desc">
                                        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.
                                    </p>
                                    <div className="link2 link-style2">
                                        <a href="service-details.html" className="read-more">Read More</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Service 4 */}
                        <div className="item-four-column">
                            <div className="our-services-box hover-up-style2 wow fadeInRight">
                                <div className="our-services-overlay"></div>
                                <span className="tf-icon icon-size4 icon-Group-7528">
                                    <span className="path1"></span>
                                    <span className="path2"></span>
                                    <span className="path3"></span>
                                </span>
                                <div className="content-features">
                                    <a href="service-details.html">
                                        <h3 className="section-heading-jost-size22">Garden Maintenance</h3>
                                    </a>
                                    <p className="section-desc">
                                        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.
                                    </p>
                                    <div className="link2 link-style2">
                                        <a href="service-details.html" className="read-more">Read More</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            {/* /Our Services Section */}
            {/* Our Team Section */}
            <section className="flat-team">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="section-title-box">
                                <h4 className="section-subtitle white wow fadeInUp">MEET OUR TEAM</h4>
                                <h2 className="section-title white wow fadeInUp">Our Creative Team</h2>
                            </div>
                            <div className="themesflat-spacer clearfix" data-desktop="0" data-mobile="60" data-smobile="60"></div>
                        </div>
                    </div>
                </div>

                {/* List of Team Members */}
                <div className="container">
                    <div className="row">
                        <div className="list-team">

                            {/* Team Member 1 */}
                            <div className="item-three-column">
                                <div className="team-box wow fadeInUp">
                                    <div className="image-staff">
                                        <div className="backround-overlay"></div>
                                        <div className="list-icon-hidden">
                                            <ul className="widgets-nav-social link-style3">
                                                <li><a href="#"><i className="fa fa-pinterest" aria-hidden="true"></i></a></li>
                                                <li><a href="#"><i className="fa fa-twitter" aria-hidden="true"></i></a></li>
                                                <li><a href="#"><i className="fa fa-instagram" aria-hidden="true"></i></a></li>
                                            </ul>
                                        </div>
                                        <img src="images/team/staff1.png" alt="Doris Jordan" />
                                    </div>
                                    <div className="info-staff link-style4">
                                        <h3 className="section-heading-rubik-size20">Doris Jordan</h3>
                                        <p className="section-desc-2 white">Design Expert</p>
                                    </div>
                                </div>
                            </div>

                            {/* Team Member 2 */}
                            <div className="item-three-column">
                                <div className="team-box wow fadeInUp">
                                    <div className="image-staff">
                                        <div className="backround-overlay"></div>
                                        <div className="list-icon-hidden">
                                            <ul className="widgets-nav-social link-style3">
                                                <li><a href="#"><i className="fa fa-pinterest" aria-hidden="true"></i></a></li>
                                                <li><a href="#"><i className="fa fa-twitter" aria-hidden="true"></i></a></li>
                                                <li><a href="#"><i className="fa fa-instagram" aria-hidden="true"></i></a></li>
                                            </ul>
                                        </div>
                                        <img src="images/team/staff2.png" alt="Johnny Ramirez" />
                                    </div>
                                    <div className="info-staff link-style4">
                                        <h3 className="section-heading-rubik-size20">Johnny Ramirez</h3>
                                        <p className="section-desc-2 white">Design Expert</p>
                                    </div>
                                </div>
                            </div>

                            {/* Team Member 3 */}
                            <div className="item-three-column">
                                <div className="team-box wow fadeInUp">
                                    <div className="image-staff">
                                        <div className="backround-overlay"></div>
                                        <div className="list-icon-hidden">
                                            <ul className="widgets-nav-social link-style3">
                                                <li><a href="#"><i className="fa fa-pinterest" aria-hidden="true"></i></a></li>
                                                <li><a href="#"><i className="fa fa-twitter" aria-hidden="true"></i></a></li>
                                                <li><a href="#"><i className="fa fa-instagram" aria-hidden="true"></i></a></li>
                                            </ul>
                                        </div>
                                        <img src="images/team/staff3.png" alt="Diana Wagner" />
                                    </div>
                                    <div className="info-staff link-style4">
                                        <h3 className="section-heading-rubik-size20">Diana Wagner</h3>
                                        <p className="section-desc-2 white">Design Expert</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
            {/* /Our Team Section */}
            <section className="flat-profolio">
                <div className="container-fluid">
                    <div className="row">
                        {/* Portfolio Item 1 */}
                        <div className="col-md-3 col-sm-6">
                            <div className="list-box-profolio wow fadeInUp">
                                <div className="image-profolio bd-radius-8-image">
                                    <img src="images/profolio/home1-item1.jpg" alt="Finished Work 1" />
                                    <div className="profolio-show">
                                        <div className="profolio-info">
                                            <div className="info">
                                                <a href="case-details.html">
                                                    <h3 className="section-heading-jost-size20" style={{ marginTop: '10px' }}>
                                                        Finished Work
                                                    </h3>
                                                </a>
                                                <p className="desc-box">Dummy text of free available</p>
                                            </div>
                                            <div className="button-next">
                                                <a className="profolio-btn" href="case-details.html"></a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Portfolio Item 2 */}
                        <div className="col-md-3 col-sm-6">
                            <div className="list-box-profolio wow fadeInDown">
                                <div className="image-profolio bd-radius-8-image">
                                    <img src="images/profolio/home1-item2.jpg" alt="Finished Work 2" />
                                    <div className="profolio-show active">
                                        <div className="profolio-info">
                                            <div className="info">
                                                <a href="case-details.html">
                                                    <h3 className="section-heading-jost-size20" style={{ marginTop: '10px' }}>
                                                        Finished Work
                                                    </h3>
                                                </a>
                                                <p className="desc-box">Dummy text of free available</p>
                                            </div>
                                            <div className="button-next">
                                                <a className="profolio-btn" href="case-details.html"></a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Portfolio Item 3 */}
                        <div className="col-md-3 col-sm-6">
                            <div className="list-box-profolio wow fadeInUp">
                                <div className="image-profolio bd-radius-8-image">
                                    <img src="images/profolio/home1-item3.jpg" alt="Finished Work 3" />
                                    <div className="profolio-show">
                                        <div className="profolio-info">
                                            <div className="info">
                                                <a href="case-details.html">
                                                    <h3 className="section-heading-jost-size20" style={{ marginTop: '10px' }}>
                                                        Finished Work
                                                    </h3>
                                                </a>
                                                <p className="desc-box">Dummy text of free available</p>
                                            </div>
                                            <div className="button-next">
                                                <a className="profolio-btn" href="case-details.html"></a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Portfolio Item 4 */}
                        <div className="col-md-3 col-sm-6">
                            <div className="list-box-profolio wow fadeInDown">
                                <div className="image-profolio bd-radius-8-image">
                                    <img src="images/profolio/home1-item4.jpg" alt="Finished Work 4" />
                                    <div className="profolio-show">
                                        <div className="profolio-info">
                                            <div className="info">
                                                <a href="case-details.html">
                                                    <h3 className="section-heading-jost-size20" style={{ marginTop: '5px' }}>
                                                        Finished Work
                                                    </h3>
                                                </a>
                                                <p className="desc-box">Dummy text of free available</p>
                                            </div>
                                            <div className="button-next">
                                                <a className="profolio-btn" href="case-details.html"></a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section className="flat-blog-home01">
                <div className="container">
                    <div className="row">
                        <div className="section-title-box">
                            <h4 className="section-subtitle wow fadeInUp">LATEST NEWS</h4>
                            <h2 className="section-title wow fadeInUp">Our Insights & Articles</h2>
                        </div>
                        <div className="col-md-12">
                            <div className="slide-blog-content">
                                <div className="owl-carousel owl-theme">
                                    <div className="item wow fadeInUp">
                                        <div className="blog-item hover-up-style2">
                                            <div className="item-overlay"></div>
                                            <div className="item-box link">
                                                <div className="content-info">
                                                    <a href="blog.html" className="folder">
                                                        Home Gardening
                                                    </a>
                                                </div>
                                                <div className="link-style6">
                                                    <div className="content-info margin-top">
                                                        <a href="blog-detail.html" className="user">
                                                            By Admin
                                                        </a>
                                                    </div>
                                                    <a href="blog-detail.html" className="section-heading-jost-size20">
                                                        Mauris neque nisiibus non elementum
                                                    </a>
                                                </div>
                                                <hr className="line-blog-item" />
                                                <h4 className="sub-title">28 JANUARY, 2020</h4>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="item wow fadeInUp">
                                        <div className="blog-item background2 hover-up-style2">
                                            <div className="item-overlay"></div>
                                            <div className="item-box box-2">
                                                <div className="content-info">
                                                    <a href="blog.html" className="folder folder-2">
                                                        Gardening Ideas
                                                    </a>
                                                </div>
                                                <div className="link-style6">
                                                    <div className="content-info margin-top">
                                                        <a href="blog-detail.html" className="user">
                                                            By Admin
                                                        </a>
                                                    </div>
                                                    <a href="blog-detail.html" className="section-heading-jost-size20">
                                                        Quisque suscipit ipsum est, eu venenatis leo
                                                    </a>
                                                </div>
                                                <hr className="line-blog-item" />
                                                <h4 className="sub-title">28 JANUARY, 2020</h4>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="item wow fadeInUp">
                                        <div className="blog-item background3 hover-up-style2">
                                            <div className="item-overlay"></div>
                                            <div className="item-box box-3">
                                                <div className="content-info">
                                                    <a href="blog.html" className="folder folder-3">
                                                        Gardening Ideas
                                                    </a>
                                                </div>
                                                <div className="link-style6">
                                                    <div className="content-info margin-top">
                                                        <a href="blog-detail.html" className="user">
                                                            By Admin
                                                        </a>
                                                    </div>
                                                    <a href="blog-detail.html" className="section-heading-jost-size20">
                                                        Maecenas interdum lorem eleifend orci aliquam
                                                    </a>
                                                </div>
                                                <hr className="line-blog-item" />
                                                <h4 className="sub-title">28 JANUARY, 2020</h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-12">
                            <div className="themesflat-spacer clearfix" data-desktop="0" data-mobile="60" data-smobile="0"></div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Home;
