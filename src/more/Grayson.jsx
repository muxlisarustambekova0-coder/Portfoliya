import React from 'react'
import './Detail.scss'
function Grayson() {
  return (
        <div className="work">
      <h1 className='work__title'>Grayson Interior Design Website</h1>

      <img
        src="/grayson.jpg" alt="Grayson Project" className='work__img'/>

      <p className='work__text'>
        Grayson — zamonaviy interyer dizayn xizmatlarini taqdim etuvchi
        premium veb-sayt. Loyiha foydalanuvchilarga uy va ofis
        interyerlari uchun professional dizayn yechimlari, loyiha
        namunalari hamda mutaxassislar bilan bog‘lanish imkoniyatlarini
        qulay interfeys orqali taqdim etishga mo‘ljallangan. Elegant
        dizayn va sifatli vizual elementlar brendning premium
        imidjini aks ettiradi.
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
          <a href="#!" className="work__link">Interyer loyiha namunalari</a>
        </li>
        <li className="work__item">
          <a href="#!" className="work__link">Professional dizayn xizmatlari</a>
        </li>
        <li className="work__item">
          <a href="#!" className="work__link">Responsive dizayn</a>
        </li>
        <li className="work__item">
          <a href="#!" className="work__link">Mijozlar fikrlari va sharhlari</a>
        </li>
        <li className="work__item">
          <a href="#!" className="work__link">Premium UI/UX dizayn</a>
        </li>
      </ul>

      <h2 className='work__title2'>Muammo va yechimlar</h2>
      <p className='work__text'>
        Loyihani ishlab chiqishda katta hajmdagi vizual kontentni
        optimallashtirish, foydalanuvchilar uchun qulay navigatsiya
        yaratish va barcha qurilmalarda bir xil sifatli tajribani
        ta'minlash ustida ishlangan.
      </p>

      <h2 className='work__title2'>Live Demo</h2>
      <a href="https://muxlisarustambekova0-coder.github.io/Grayson/" className='silka'>Saytni ochish</a>
    </div>
  )
}

export default Grayson