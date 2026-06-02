import React from 'react'
import dealsImg from "../../assets/deals.png";

const DealsSection = () => {
  return (
    <section className='section__container deals__container'>
        <div className='deals__image'>
            <img src={dealsImg} alt="" />
        </div>

        <div className='deals__content'>
            <h5>ისარგებლეთ 20%-მდე ფასდაკლებით</h5>
            <h4>ამ თვის საუკეთესო შეთავაზებები</h4>
            <p>ჩვენი ამ თვის ქალთა მოდის საუკეთესო შეთავაზებები შექმნილია იმისთვის, 
            რომ თქვენი სტილის ოცნებები რეალობად აქციოს ბიუჯეტის გადაჭარბების გარეშე.
            აღმოაჩინეთ დახვეწილი ტანსაცმლის, აქსესუარებისა და ფეხსაცმლის შერჩეული კოლექცია, 
            რომელიც თქვენს გარდერობს ახალ დონეზე აიყვანს.</p>
            <div className='deals__countdown flex-wrap'>
                <div className='deals__countdown__card'>
                    <h4>14</h4>
                    <p>დღე</p>
                </div>
                <div className='deals__countdown__card'>
                    <h4>20</h4>
                    <p>საათი</p>
                </div>
                <div className='deals__countdown__card'>
                    <h4>15</h4>
                    <p>წთ</p>
                </div>
                <div className='deals__countdown__card'>
                    <h4>05</h4>
                    <p>წმ</p>
                </div>

            </div>

        </div>
    </section>
  )
}

export default DealsSection