import React from 'react'

import instaImg1 from "../assets/instagram-1.jpg"
import instaImg2 from "../assets/instagram-2.jpg"
import instaImg3 from "../assets/instagram-3.jpg"
import instaImg4 from "../assets/instagram-4.jpg"
import instaImg5 from "../assets/instagram-5.jpg"
import instaImg6 from "../assets/instagram-6.jpg"

const Footer = () => {
  return (
    <>
    <footer className='section__container footer__container'>
        <div className='footer__col'>
            <h4>საკონტაქტო ინფორმაცია</h4>
            <p>
                <span><i className="ri-map-pin-2-fill"></i></span>
                123,რუსთაველის გამზირი,თბილისი
            </p>
            <p>
                <span><i className="ri-mail-fill"></i></span>
                support@lebaba.com
            </p>
            <p>
                <span><i className="ri-phone-fill"></i></span>
                (+995)593 201 957
            </p>
        </div>

        <div className='footer__col'>
            <h4>კომპანია</h4>
            <a href="/">მთავარი</a>
            <a href="/">ჩვენს შესახებ</a>
            <a href="/">ითანამშრომლეთ ჩვენთან</a>
            <a href="/">ჩვენი ბლოგი</a>
            <a href="/">წესები და პირობები</a>
        </div>

        <div className='footer__col'>
            <h4>სასარგებლო ბმულები</h4>
            <a href="/">დახმარება</a>
            <a href="/">შეუკვეთის თვალყურის დევნება</a>
            <a href="/">კაცები</a>
            <a href="/">ქალები</a>
            <a href="/">კაბები</a>
        </div>
        <div className='footer__col'>
            <h4>ინსტაგრამი</h4>
            <div className='instagram__grid'>
                <img src={instaImg1} alt="" />
                <img src={instaImg2} alt="" />
                <img src={instaImg3} alt="" />
                <img src={instaImg4} alt="" />
                <img src={instaImg5} alt="" />
                <img src={instaImg6} alt="" />
            </div>
        </div>
    </footer>

    <div className='footer__bar'>
        საავტორო უფლებები © 2026 Lebaba. ყველა უფლება დაცულია.
    </div>
    </>
  )
}

export default Footer