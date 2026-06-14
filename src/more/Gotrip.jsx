import React from 'react'
import './Detail.scss'
function Gotrip() {
  return (
       <div className="work">
      <h1 className='work__title'>GoTrip Travel Website</h1>

      <img src="/gotrip.jpg" alt="GoTrip Project" className='work__img'/>

      <p className='work__text'>
        GoTrip — foydalanuvchilarga dunyoning eng mashhur sayohat
        yo‘nalishlarini kashf etish imkonini beruvchi zamonaviy travel
        platforma. Loyiha sayohat paketlari, mashhur destinatsiyalar,
        sayyohlar fikrlari va bron qilish imkoniyatlarini qulay va
        jozibador interfeys orqali taqdim etishga mo‘ljallangan.
        Minimalistik dizayn va sifatli vizual elementlar foydalanuvchiga
        yoqimli tajriba yaratadi.
      </p>

      <h2 className='work__title2'>Texnologiyalar</h2>
      <ul className='work__list'>
        <li className="work__item">
          <a href="#!" className="work__link">HTML</a>
        </li>
        <li className="work__item">
          <a href="#!" className="work__link">SCSS</a>
        </li>
        <li className="work__item">
          <a href="#!" className="work__link">React</a>
        </li>
      </ul>

      <h2 className='work__title2'>Asosiy imkoniyatlar</h2>
      <ul className='work__list'>
        <li className="work__item">
          <a href="#!" className="work__link">Mashhur sayohat yo‘nalishlari</a>
        </li>
        <li className="work__item">
          <a href="#!" className="work__link">Online bron qilish imkoniyati</a>
        </li>
        <li className="work__item">
          <a href="#!" className="work__link">Responsive dizayn</a>
        </li>
        <li className="work__item">
          <a href="#!" className="work__link">Foydalanuvchi sharhlari</a>
        </li>
        <li className="work__item">
          <a href="#!" className="work__link">Premium UI/UX dizayn</a>
        </li>
      </ul>

      <h2 className='work__title2'>Muammo va yechimlar</h2>
      <p className='work__text'>
        Loyihani ishlab chiqishda katta hajmdagi rasmlarni optimallashtirish,
        mobil qurilmalarda interfeysning moslashuvchanligini ta'minlash va
        foydalanuvchilarga qulay navigatsiya yaratishga alohida e'tibor
        qaratilgan.
      </p>

      <h2 className='work__title2'>Live Demo</h2>
      <a href="https://muxlisarustambekova0-coder.github.io/GoTrip/" className='silka'>Saytni ochish</a>
    </div>
  )
}

export default Gotrip