import React from 'react'
import './Detail.scss'
function Parfume() {
  return (
    <div className="work">
      <h1 className='work__title'>Perfume Line Website</h1>

      <img
        src="/parfume.jpg" alt="Perfume Line Project" className='work__img'/>

      <p className='work__text'>
        Perfume Line — premium atirlar kolleksiyasini namoyish etish
        uchun yaratilgan zamonaviy landing page. Loyiha mahsulotlarning
        nafisligi va eksklyuzivligini ta'kidlash, mijozlarga brend
        haqida to'liq ma'lumot berish hamda mahsulotlarni jozibali
        tarzda taqdim etishga qaratilgan.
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
        <li className="work__item"><a href="#!" className="work__link">Premium va elegant UI</a></li>
        <li className="work__item"><a href="#!" className="work__link">Mahsulotlar katalogi</a></li>
        <li className="work__item"><a href="#!" className="work__link">Brend haqida ma'lumot</a></li>
        <li className="work__item"><a href="#!" className="work__link">Zamonaviy animatsiyalar</a></li>
      </ul>

      <h2 className='work__title2'>Muammo va yechimlar</h2>
      <p className='work__text'>
        Loyihada premium mahsulot atmosferasini yaratish, vizual
        elementlarni uyg'unlashtirish va barcha ekran o'lchamlarida
        qulay foydalanuvchi tajribasini ta'minlash ustida ishlangan.
      </p>

      <h2 className='work__title2'>Live Demo</h2>
      <a href="https://www.figma.com/design/RhxTw5EHDRddinaY0FpF80/PERFUME-LINE?node-id=0-1&p=f&t=XCQXPZMrSjeJIFuf-0" className='silka'>Saytni ochish</a>
    </div>
  )
}

export default Parfume