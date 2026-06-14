import React from 'react'
import './Detail.scss'
function Clothes() {
    return (
        <div className="work">
            <h1 className='work__title'>Clothing Store E-Commerce Website</h1>

            <img
                src="/clothing.jpg" alt="Clothing Store Project" className='work__img' />

            <p className='work__text'>
                Clothing Store — zamonaviy kiyim-kechak brendi uchun yaratilgan
                e-commerce veb-sayt. Loyiha foydalanuvchilarga erkaklar va ayollar
                uchun eng so‘nggi moda kolleksiyalarini ko‘rish, mahsulotlar haqida
                ma'lumot olish va qulay xarid qilish imkoniyatini taqdim etadi.
                Minimalistik dizayn, sifatli mahsulot rasmlari va intuitiv
                navigatsiya xarid jarayonini yanada qulaylashtiradi.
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
                    <a href="#!" className="work__link">Kategoriyalar bo‘yicha saralash</a>
                </li>
                <li className="work__item">
                    <a href="#!" className="work__link">Yangi kolleksiyalar bo‘limi</a>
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
                Loyihada ko‘plab mahsulotlarni tartibli va qulay ko‘rsatish,
                xarid jarayonini soddalashtirish hamda barcha qurilmalarda
                bir xil sifatli foydalanuvchi tajribasini yaratish ustida
                ishlangan.
            </p>

            <h2 className='work__title2'>Live Demo</h2>
            <a href="https://www.figma.com/design/kN3UaIiIHG9UYF641iWqjY/Design-Clothing-store?node-id=0-1&p=f&t=0RbNhAh9f1Vb8u1T-0" className='silka'>Saytni ochish</a>
        </div>
    )
}

export default Clothes