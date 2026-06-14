import React from 'react'
import './Detail.scss'

function Nike2() {
  return (
    <div className="work">
      <h1 className='work__title'>Boulevard Market Website</h1>

      <img
        src="/nike2.jpg" alt="Boulevard Market Project" className='work__img'/>

      <p className='work__text'>
        Boulevard Market — zamonaviy va foydalanuvchi uchun qulay
        e-commerce websayt dizayni. Loyihada mahsulotlarni ko'rish,
        kategoriyalar bo'yicha saralash va xarid jarayonini
        soddalashtirishga e'tibor qaratilgan.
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
        <li className="work__item"><a href="#!" className="work__link">Mahsulotlar katalogi</a></li>
        <li className="work__item"><a href="#!" className="work__link">Kategoriyalar bo'yicha filter</a></li>
        <li className="work__item"><a href="#!" className="work__link">Mahsulot tafsilotlari sahifasi</a></li>
        <li className="work__item"><a href="#!" className="work__link">Zamonaviy UI/UX dizayn</a></li>
      </ul>

      <h2 className='work__title2'>Muammo va yechimlar</h2>
      <p className='work__text'>
        Loyihada murakkab e-commerce interfeysini sodda va qulay
        ko'rinishda yaratish, komponentlarni qayta ishlatish va
        barcha qurilmalarga moslashtirish ustida ishlangan.
      </p>

      <h2 className='work__title2'>Live Demo</h2>
      <a href="https://muxlisarustambekova0-coder.github.io/Nike/" className='silka'>Saytni ochish</a>
    </div>
  );
}

export default Nike2;