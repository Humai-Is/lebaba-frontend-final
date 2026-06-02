import React from 'react'

const PromoBanner = () => {
  return (
    <section className='section__container banner__container'>
        <div className='banner__card'>
            <span><i className="ri-truck-line"></i></span>
            <h4>უფასო მიწოდება</h4>
            <p>გთავაზობთ კომფორტს და შესაძლებლობას, 
            იშოპინგოთ ნებისმიერი ადგილიდან და ნებისმიერ დროს.</p>
        </div>
        <div className='banner__card'>
            <span><i className="ri-money-dollar-circle-line"></i></span>
            <h4>100% თანხის დაბრუნების გარანტია</h4>
            <p>ელექტრონული კომერციის საიტებზე არსებობს შეფასების სისტემა, 
            სადაც მომხმარებლებს შეუძლიათ დატოვონ თავიანთი უკუკავშირი.</p>
        </div>
        <div className='banner__card'>
            <span><i className="ri-user-voice-fill"></i></span>
            <h4>სანდო მხარდაჭერა</h4>
            <p>მომხმარებელთა მხარდაჭერა — ყველა შეკითხვასა და პრობლემაზე დახმარება.</p>
        </div>
    </section>
  )
}

export default PromoBanner