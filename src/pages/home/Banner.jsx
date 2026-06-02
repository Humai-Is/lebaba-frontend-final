import React from 'react'
import { Link } from 'react-router-dom'

import bannerImg from "../../assets/header.png"

const Banner = () => {
  return (
    <div className='section__container header__container'>
         <div className='header__content z-30'>
            <h4 className='uppercase'>20% მდე ფასდაკლება</h4>
            <h1>გოგონების მოდა</h1>
            <p>აღმოაჩინეთ უახლესი ტენდენციები და გამოხატეთ თქვენი უნიკალური სტილი ჩვენს ქალთა მოდის ვებსაიტზე. გაეცანით საგულდაგულოდ შერჩეულ კოლექციას ტანსაცმლის, 
            აქსესუარებისა და ფეხსაცმლის, რომელიც ყველა გემოვნებასა და ნებისმიერ შემთხვევას შეესაბამება.</p>
            <button className='btn'><Link to='/shop'>აღმოაჩინეთ ახლა</Link></button>
         </div>
         <div className='header__image'>
            <img src={bannerImg} alt="banner image" />
         </div>
    </div>
  )
}

export default Banner