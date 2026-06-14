import React from 'react'
import './Detail.scss'
function Mountain() {
  return (
     <div className="work">
      <h1 className='work__title'>Mountain Travel Website</h1>

      <img
        src="/mountain.jpg" alt="Mountain Project" className='work__img' />

      <p className='work__text'>
        Mountain Travel — tog'lar, sayohat va outdoor sarguzashtlarga
        bag'ishlangan zamonaviy landing page. Loyiha foydalanuvchilarga
        tabiat qo'ynidagi sayohatlar, trekking yo'nalishlari va
        ekstremal dam olish imkoniyatlarini ta'sirli vizual dizayn
        orqali taqdim etishga mo'ljallangan. Minimalistik interfeys va
        katta hajmdagi rasmlar foydalanuvchiga immersiv tajriba
        yaratadi.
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
        <li className="work__item"><a href="#!" className="work__link">Travel va trekking ma'lumotlari</a></li>
        <li className="work__item"><a href="#!" className="work__link">Zamonaviy hero section</a></li>
        <li className="work__item"><a href="#!" className="work__link">Minimalistik navigatsiya</a></li>
        <li className="work__item"><a href="#!" className="work__link">Premium UI/UX dizayn</a></li>
      </ul>

      <h2 className='work__title2'>Muammo va yechimlar</h2>
      <p className='work__text'>
        Loyihada katta hajmdagi fon rasmlarini optimallashtirish,
        matnlarning o'qilish qulayligini saqlash va barcha qurilmalarda
        bir xil foydalanuvchi tajribasini yaratish ustida ishlangan.
      </p>

      <h2 className='work__title2'>Live Demo</h2>
      <a href="https://muxlisarustambekova0-coder.github.io/Mountain/" className='silka'>Saytni ochish</a>
    </div>
  )
}

export default Mountain