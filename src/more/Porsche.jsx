import React from 'react'
import './Detail.scss'
function Porsche() {
  return (
    <div className="work">
      <h1 className='work__title'>Porsche Landing Page</h1>

      <img
        src="/porsshe.jpg" alt="Porsche Project" className='work__img'/>

      <p className='work__text'>
        Porsche Landing Page — premium avtomobil brendi uchun
        yaratilgan zamonaviy va elegant websayt. Loyiha Porsche
        avtomobillarining dizayni, tezligi va texnologiyalarini
        foydalanuvchilarga ta'sirli tarzda taqdim etishga
        mo'ljallangan. Dizayn minimalizm, kuch va hashamat
        konsepsiyasiga asoslangan.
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
        <li className="work__item"><a href="#!" className="work__link">Premium UI/UX</a></li>
        <li className="work__item"><a href="#!" className="work__link">Avtomobil ma'lumotlari</a></li>
        <li className="work__item"><a href="#!" className="work__link">Model xususiyatlari va statistika</a></li>
        <li className="work__item"><a href="#!" className="work__link">Interaktiv CTA bo'limlari</a></li>
      </ul>

      <h2 className='work__title2'>Muammo va yechimlar</h2>
      <p className='work__text'>
        Loyihada premium avtomobil brendining uslubini web
        interfeysga moslashtirish, katta hajmdagi rasmlarni
        optimallashtirish va barcha qurilmalarda bir xil
        foydalanuvchi tajribasini yaratish ustida ishlangan.
      </p>

      <h2 className='work__title2'>Live Demo</h2>
      <a href="https://muxlisarustambekova0-coder.github.io/Porsche2/" className='silka'>Saytni ochish</a>
    </div>
  )
}

export default Porsche