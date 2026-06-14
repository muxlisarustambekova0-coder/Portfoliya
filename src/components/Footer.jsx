import React from 'react'
import './Navbar.scss'
function Footer() {
    return (
        <div className='footer'>
            <div className="container">
                <div className="footer__card">
                    <h3 className="footer__title">Address</h3>
                    <p className="footer__text">Viloyat: Toshkent</p>
                    <p className="footer__text">Tuman: Zangiota</p>
                    <p className="footer__text">Mahalla: Madaniyat MFY</p>
                    <p className="footer__text">Uy: 43-uy</p>
                </div>
                <div className="footer__card">
                    <h3 className="footer__title">Me</h3>
                    <img src="/ozim.png" alt="" className='me' />
                </div>
                <div className="footer__card">
                    <h3 className="footer__title">Contact</h3>
                    <div className="boxes">
                        <img src="/public/telephone.png" alt="" />
                        <h4 className="footer__info">+998 93 041 39 37</h4>
                    </div>
                    <div className="boxes">
                        <img src="/public/mail.png" alt="" />
                        <h4 className="footer__info">muxlisarustambekova0@gmail.com</h4>
                    </div>
                    <div className="boxes">
                        <img src="/public/telegram.png" alt="" />
                        <h4 className="footer__info">@rustambekovaM0306</h4>
                    </div>
                    <div className="boxes">
                        <img src="/public/instagram.png" alt="" />
                        <h4 className="footer__info">mukhlisa_0603_</h4>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Footer