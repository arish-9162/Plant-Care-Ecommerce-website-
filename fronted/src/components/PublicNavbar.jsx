import { Link } from "react-router-dom";
import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function PublicNavbar() {
  return (
    <div className="flat-header-box">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="container">
              <div className="row">
                <div className="top-header1">
                  <div className="top-header-inner">
                    <div className="top-bar-left">
                      <span className="top-location">2072 Pinnickinick Street, WA 98370</span>
                      <span className="top-mail">info@website.com</span>
                    </div>
                    <div className="top-bar-right">
                      <ul className="widgets-nav-social">
                        <li><a href="#"><i className="fa fa-facebook" aria-hidden="true"></i></a></li>
                        <li><a href="#"><i className="fa fa-twitter" aria-hidden="true"></i></a></li>
                        <li><a href="#"><i className="fa fa-google-plus" aria-hidden="true"></i></a></li>
                        <li><a href="#"><i className="fa fa-instagram" aria-hidden="true"></i></a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Header */}
            <header id="header" className="header bg-color" style={{ marginTop: "0px" }}>
              <div className="container">
                <div className="row">
                  <div className="header-wrap-home1">
                    <div className="col-md-3">
                      <div className="inner-header">

                        <div className="logo-header">
                          <Link to="/" title="Home">
                            <img src="icon/logo-dark.png" alt="Logo" />
                          </Link>
                        </div>

                        {/* /logo */}

                        <div className="btn-menu">
                          <span></span>
                        </div>
                        {/* /mobile menu button */}
                      </div>
                    </div>



                    <div className="col-md-6">
                      <div className="nav-wrap">
                        <nav id="mainnav" className="mainnav">
                          <ul className="menu">
                            <li className="current-menu-item">
                              <Link to="/" title="Home">Home</Link>
                            </li>

                            <li className="menu-item-has-children">
                              <Link to="/about" title="About">About</Link>
                              <ul className="sub-menu">
                                <li><Link to="/about" title="About Us">About Us</Link></li>
                                <li><Link to="/team" title="Team">Team</Link></li>
                                <li><Link to="/faq" title="FAQ">Faq</Link></li>
                              </ul>
                            </li>

                            <li className="menu-item-has-children">
                              <Link to="/services" title="Services">Services</Link>
                              <ul className="sub-menu">
                                <li><Link to="/services" title="Services">Services</Link></li>
                                <li><Link to="/service-details" title="Service Details">Service Details</Link></li>
                              </ul>
                            </li>

                            <li className="menu-item-has-children">
                              <Link to="/case-study" title="Case">Case</Link>
                              <ul className="sub-menu">
                                <li><Link to="/case-study" title="Case Study">Case Study</Link></li>
                                <li><Link to="/case-details" title="Case Details">Case Details</Link></li>
                              </ul>
                            </li>

                            <li className="menu-item-has-children">
                              <Link to="/blog" title="Blog">Blog</Link>
                              <ul className="sub-menu">
                                <li><Link to="/blog" title="Blog Standard">Blog Standard</Link></li>
                                <li><Link to="/blog-detail" title="Blog Detail">Blog Detail</Link></li>
                              </ul>
                            </li>

                            <li>
                              <Link to="/contact" title="Contact">Contact</Link>
                            </li>

                          </ul>
                        </nav>
                      </div>
                    </div>


                    <div className="col-md-3">
                      <div className="site-header-right">
                        <div className="header-inner">
                          <div className="search flat-show-search">
                            <div className="show-search">
                              <a href=""><i className="fa fa-search"></i></a>
                            </div>
                            <div className="top-search widgets-input">
                              <form action="" id="searchform-all" className="header-search search-form">
                                <div className="input-group">
                                  <input type="search" id="s" className="search-field" placeholder="Search here" aria-label="Search" />
                                  <button className="search-submit" type="submit" title="Search"></button>
                                </div>
                              </form>
                            </div>
                          </div>
                          <div className="dropdown" style={{ position: "relative" }}>
                            <button
                              className="dropdown-toggle"
                              type="button"
                              id="dropdownMenuButton"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                              style={{
                                background: 'none',
                                border: 'none',
                                boxShadow: 'none',
                                padding: 0,
                                margin: 0,
                                color: '#000'
                              }}
                            >
                              <i className="fa fa-user-plus big-icon"></i>
                            </button>
                            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuButton">
                              <li><Link className="dropdown-item" to="/signup">Signup</Link></li>
                              <li><Link className="dropdown-item" to="/login">Login</Link></li>
                            </ul>
                          </div>




                        </div>
                      </div>
                      {/* header right */}
                    </div>
                  </div>
                </div>
              </div>
            </header>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PublicNavbar;
