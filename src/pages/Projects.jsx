import React from 'react'
import './Pages.scss'
import Nike from '../more/Nike'
import Nike2 from '../more/Nike2'
import Velocity from '../more/Velocity'
import Porsche from '../more/Porsche'
import Parfume from '../more/Parfume'
import Mountain from '../more/Mountain'
import Gotrip from '../more/Gotrip'
import Grayson from '../more/Grayson'
import Airpods from '../more/Airpods'
import Clothes from '../more/Clothes'
import { Link } from "react-router-dom";

function Projects() {
  return (


    <div className="projects">
      <div className="container">
        <h1 className="projects__title">Mening proyektlarim</h1>
        <div className="projects__boxes">
          <div className="projects__box">
            <img src="/nike1.jpg" alt="img" />

            <h2 className="box__title">Nike</h2>
            <p className="box__text">Ushbu loyiha Nike brendining zamonaviy va innovatsion uslubidan ilhomlanib yaratilgan onlayn sport mahsulotlari do'koni interfeysidir...</p>
            <Link to="/Nike"><button className='box__btn'>Batafsil</button></Link>
          </div>
          <div className="projects__box">
            <img src="/nike2.jpg" alt="img" />
            <h2 className="box__title">Nike</h2>
            <p className="box__text">Nike New loyihasi sport mahsulotlarini onlayn tarzda namoyish etish va sotish uchun ishlab chiqilgan zamonaviy veb-interfeys dizaynidir...</p>
            <Link to="/Nike2"><button className='box__btn'>Batafsil</button></Link>



          </div>
          <div className="projects__box">
            <img src="/velocity.jpg" alt="img" />
            <h2 className="box__title">Velocity</h2>
            <p className="box__text">Velocity loyihasi zamonaviy biznes, startap va IT kompaniyalar uchun mo‘ljallangan landing page (taqdimot sayti) dizaynidir...</p>
            <Link to="/Velocity"><button className='box__btn'>Batafsil</button></Link>
          </div>
          <div className="projects__box">
            <img src="/porsshe.jpg" alt="img" />
            <h2 className="box__title">Porsche</h2>
            <p className="box__text">Porsche Design loyihasi avtomobillarni zamonaviy usulda taqdim etish uchun ishlab chiqilgan veb-interfeys dizaynidir...</p>
            <Link to="/Porsche"><button className='box__btn'>Batafsil</button></Link>
          </div>
          <div className="projects__box">
            <img src="/parfume.jpg" alt="img" />
            <h2 className="box__title">Parfume</h2>
            <p className="box__text">PERFUME LINE loyihasi parfyumeriya mahsulotlarini estetik ko‘rinishda taqdim etish uchun yaratilgan veb-sayt dizaynidir...</p>
            <Link to="/Parfume"><button className='box__btn'>Batafsil</button></Link>
          </div>
          <div className="projects__box">
            <img src="/mountain.jpg" alt="img" />
            <h2 className="box__title">Mountain</h2>
            <p className="box__text">Mountain loyihasi sayohat, turizm va tog‘ turizmini targ‘ib qilishga mo‘ljallangan zamonaviy veb-sayt dizaynidir...</p>
            <Link to="/Mountain"><button className='box__btn'>Batafsil</button></Link>
          </div>
          <div className="projects__box">
            <img src="/gotrip.jpg" alt="img" />
            <h2 className="box__title">Go Trip</h2>
            <p className="box__text">GoTrip loyihasi sayohat va turizm xizmatlarini taqdim etishga mo‘ljallangan zamonaviy veb-sayt dizaynidir...</p>
            <Link to="/Gotrip"><button className='box__btn'>Batafsil</button></Link>
          </div>
          <div className="projects__box">
            <img src="/grayson.jpg" alt="img" />
            <h2 className="box__title">Grayson</h2>
            <p className="box__text">Grayson Lesson loyihasi foydalanuvchilarga onlayn ta'lim xizmatlarini taqdim etish uchun yaratilgan zamonaviy veb-platforma dizaynidir...</p>
            <Link to="/Grayson"><button className='box__btn'>Batafsil</button></Link>
          </div>
          <div className="projects__box">
            <img src="/airpods.jpg" alt="img" />
            <h2 className="box__title">AirPods</h2>
            <p className="box__text">Boulevard Market loyihasi zamonaviy onlayn supermarket va mahsulotlar savdosi uchun mo‘ljallangan e-commerce veb-sayt dizaynidir...</p>
            <Link to="/AirPods"><button className='box__btn'>Batafsil</button></Link>
          </div>
          <div className="projects__box">
            <img src="clothing.jpg" alt="img" />
            <h2 className="box__title">Clothing store</h2>
            <p className="box__text">Clothing Store loyihasi zamonaviy kiyim-kechak mahsulotlarini onlayn tarzda taqdim etish va sotish uchun yaratilgan veb-sayt...</p>
            <Link to="/Clothes"><button className='box__btn'>Batafsil</button></Link>
          </div>
        </div>

      </div>
    </div>

  )
}

export default Projects