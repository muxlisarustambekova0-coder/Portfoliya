import React from 'react'
import './Detail.scss'
function Airpods() {
  return (
        <div className="work">
      <h1 className='work__title'>Boulevard Market E-Commerce Website</h1>

      <img
        src="/airpods.jpg" alt="Boulevard Market Project" className='work__img'/>

      <p className='work__text'>
        Boulevard Market — zamonaviy supermarket va online xarid
        platformasi uchun yaratilgan e-commerce veb-sayt. Loyiha
        foydalanuvchilarga kundalik mahsulotlar, oziq-ovqatlar va
        maxsus takliflarni qulay tarzda ko‘rib chiqish hamda xarid
        qilish imkoniyatini beradi. Minimalistik dizayn, sifatli
        mahsulot rasmlari va intuitiv navigatsiya foydalanuvchi
        tajribasini yanada yaxshilaydi.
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
          <a href="#!" className="work__link">Mahsulotlar katalogi</a>
        </li>
        <li className="work__item">
          <a href="#!" className="work__link">Chegirmalar va aksiyalar bo‘limi</a>
        </li>
        <li className="work__item">
          <a href="#!" className="work__link">Qulay mahsulot qidiruvi</a>
        </li>
        <li className="work__item">
          <a href="#!" className="work__link">Responsive dizayn</a>
        </li>
        <li className="work__item">
          <a href="#!" className="work__link">Premium UI/UX dizayn</a>
        </li>
      </ul>

      <h2 className='work__title2'>Muammo va yechimlar</h2>
      <p className='work__text'>
        Loyihada ko‘p sonli mahsulotlarni tartibli ko‘rsatish,
        foydalanuvchilar uchun tezkor qidiruv tizimini yaratish va
        barcha qurilmalarda qulay xarid tajribasini ta'minlash ustida
        ishlangan.
      </p>

      <h2 className='work__title2'>Live Demo</h2>
      <a href="https://muxlisarustambekova0-coder.github.io/AirPods-/" className='silka'>Saytni ochish</a>
    </div>
  )
}

export default Airpods