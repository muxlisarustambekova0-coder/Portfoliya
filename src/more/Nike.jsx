import React from 'react'
import './Detail.scss'
function Nike() {
  return (
    <div className="work">
      <h1 className='work__title'>Nike Store Website</h1>
      <img src="/nike1.jpg" alt="Nike Project" className='work__img'/>
      <p className='work__text'>
        Nike Store — bu React yordamida yaratilgan zamonaviy
        e-commerce websayt. Foydalanuvchilar mahsulotlarni
        ko'rishi, qidirishi va xarid qilishi mumkin.
      </p>
        <h2 className='work__title2'>Texnologiyalar</h2>
      <ul className='work__list'>
        <li className="work__item"><a href="#!" className="work__link">HTML</a></li>
        <li className="work__item"><a href="#!" className="work__link">CSS</a></li>
        <li className="work__item"><a href="#!" className="work__link">JavaScript</a></li>
      </ul>

      <h2 className='work__title2'>Asosiy imkoniyatlar</h2>
      <ul className='work__list'>
        <li className="work__item"><a href="#!" className="work__link">Responsive dizayn</a></li>
        <li className="work__item"><a href="#!" className="work__link">Mahsulotlar katalogi</a></li>
        <li className="work__item"><a href="#!" className="work__link">Qidiruv tizimi</a></li>
        <li className="work__item"><a href="#!" className="work__link">Kategoriyalar bo'yicha filter</a></li>
        <li className="work__item"><a href="#!" className="work__link">Cart (savat)</a></li>
      </ul>

      <h2 className='work__title2'>Muammo va yechimlar</h2>
      <p className='work__text'>
        Loyihada React Router va componentlar bilan ishlash,
        state management va responsive dizayn ustida ishlangan.
      </p>

     

      <h2 className='work__title2'>Live Demo</h2>
      <a href="https://muxlisarustambekova0-coder.github.io/nike3/" className='silka' >Saytni ochish</a>
    </div>
  );
}

export default Nike;
