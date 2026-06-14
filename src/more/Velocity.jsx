import React from 'react'
import './Detail.scss'
function Velocity() {
  return (
     <div className="work">
      <h1 className='work__title'>Velocity Landing Page</h1>

      <img
        src="/velocity.jpg"
        alt="Velocity Project"
        className='work__img'
      />

      <p className='work__text'>
        Velocity — zamonaviy startup va texnologik mahsulotlar uchun
        yaratilgan landing page loyihasi. Dizayn foydalanuvchilarga
        mahsulot imkoniyatlarini tushunarli tarzda taqdim etish,
        xizmatlarni namoyish qilish va mijozlarni jalb qilishga
        qaratilgan.
      </p>

      <h2 className='work__title2'>Texnologiyalar</h2>
      <ul className='work__list'>
        <li className="work__item"><a href="#!" className="work__link">HTML</a></li>
        <li className="work__item"><a href="#!" className="work__link">SCSS</a></li>
        <li className="work__item"><a href="#!" className="work__link">React</a></li>
      </ul>

      <h2 className='work__title2'>Asosiy imkoniyatlar</h2>
      <ul className='work__list'>
        <li className="work__item"><a href="#!" className="work__link">Responsive dizayn</a></li>
        <li className="work__item"><a href="#!" className="work__link">Modern UI/UX</a></li>
        <li className="work__item"><a href="#!" className="work__link">Hero section va CTA bloklari</a></li>
        <li className="work__item"><a href="#!" className="work__link">Xizmatlar va imkoniyatlar taqdimoti</a></li>
        <li className="work__item"><a href="#!" className="work__link">Tezkor va qulay navigatsiya</a></li>
      </ul>

      <h2 className='work__title2'>Muammo va yechimlar</h2>
      <p className='work__text'>
        Loyihada zamonaviy landing page strukturasini yaratish,
        komponentlarni qayta ishlatish va barcha ekran o'lchamlariga
        moslashuvchan interfeys ishlab chiqish ustida ishlangan.
      </p>

      <h2 className='work__title2'>Live Demo</h2>
      <a href="https://muxlisarustambekova0-coder.github.io/Velocity/" className='silka'>Saytni ochish</a>
    </div>
  )
}

export default Velocity