import React from 'react';
import { Link } from "react-router-dom";

function UserNavbar() {
  return (
    <>
      {/* Top Header */}
      <div className="top-header">
        <div className="container-fluid">
          <div className="row">
            <div className="col md-4">
              <div className="top-bar-left">
                <p className="top-location">2072 Pinnickinick Street, WA 98370</p>
              </div>
            </div>
            <div className="col md-8">
              <div className="top-bar-right link-style3">
                <Link to="/" className="top-mail">info@website.com</Link>
                <ul className="widgets-nav-social">
                  <li><Link to="/"><i className="fa fa-facebook" aria-hidden="true"></i></Link></li>
                  <li><Link to="/"><i className="fa fa-twitter" aria-hidden="true"></i></Link></li>
                  <li><Link to="/"><i className="fa fa-google-plus" aria-hidden="true"></i></Link></li>
                  <li><Link to="/"><i className="fa fa-instagram" aria-hidden="true"></i></Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header id="header" className="header header-style2 bg-color">
        <div className="container-fluid">
          <div className="row">
            <div className="header-wrap">
              <div className="col-md-3">
                <div className="inner-header">
                  <div className="logo-header">
                    <Link to="/" title="">
                      <img src="/icon/logo-dark.png" alt="Logo" />
                    </Link>
                  </div>
                  <div className="btn-menu">
                    <span></span>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="nav-wrap">
                  <nav id="mainnav" className="mainnav">
                    <ul className="menu">
                      <li>
                        <Link to="/user/dashboard">Home</Link>
                      </li>
                      <li className="menu-item-has-children">
                        <Link to="#">Plants</Link>
                        <ul className="sub-menu">
                          <li>
                            <Link to="/user/indoor">Indoor</Link>
                          </li>
                          <li>
                            <Link to="/user/outdoor">Outdoor</Link>
                          </li>
                          <li>
                            <Link to="/user/succulent">Succulent</Link>
                          </li>
                          <li>
                            <Link to="/user/herbs">Herbs</Link>
                          </li>
                          <li>
                            <Link to="/user/flowering">Flowering</Link>
                          </li>
                        </ul>
                      </li>

                      <li>
                        <Link to="/user/problems">Problems</Link>
                      </li>
                      <li>
                        <Link to="/user/allplants">All Plants</Link>
                      </li>
                      <li>
                        <Link to="/user/about">About Us</Link>
                      </li>
                      <li className="menu-item-has-children">
                        <Link to="#">Setting</Link>
                        <ul className="sub-menu">
                          <li>
                            <Link to="/user/changepassword">Change Password</Link>
                          </li>
                          <li>
                            <Link to="/user/profile">My Profile</Link>
                          </li>
                          <li>
                            <Link to="/">Log Out</Link>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>


              <div className="col-md-3">
                <div className="site-header-right">
                  <div className="header-inner">


                    <div className="cart">
                      <Link to="/user/cart" className="cart-btn">
                        <i className="fa fa-shopping-cart"></i>
                      </Link>
                    </div>

                    <div className="button">
                      <Link to="/user/myplants" className="btn">
                        My Plants
                      </Link>
                    </div>

                  </div>
                </div>
              </div>
            </div> {/* /.header-wrap */}
          </div> {/* /.row */}
        </div> {/* /.container */}
      </header>
    </>
  );
}

export default UserNavbar;
