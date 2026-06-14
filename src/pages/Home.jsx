import React from 'react'
import Navbar from '../components/Navbar'
import './Pages.scss'
function Home() {
    return (
        <div className='home'>
            <div className="container">
                <div className="home__content">
                    <p className="content__title">Hi! My name's <span>Muxlisa</span> Frontend Developer</p>
                    <div className="content__btns">
                        <a href="#about" className="content__btn">
                            O'zim haqimda
                        </a>

                        <a href="#edu" className="content__btn">
                            Ta'lim
                        </a>

                        <a href="#purpose" className="content__btn">
                            Maqsadlarim
                        </a>
                    </div>
                </div>

            </div>
            
            <div className="about" id='about'>
                <div className="container">
                    <h2 className="about__title">O'zim haqimda</h2>
                    <div className="about__info">
                        <p className="about__text">  Men 15 yoshdaman. Frontend dasturlash yo'nalishini o'rganish maqsadida
                            Proweb o'quv markazida tahsil oldim. O'qish davomida HTML, CSS, SCSS,
                            JavaScript, React va boshqa zamonaviy texnologiyalarni o'rgandim.
                            Dastlab ayrim mavzular qiyinchilik tug'dirgan bo'lsa-da, muntazam
                            amaliyot va izlanishlar orqali ularni muvaffaqiyatli o'zlashtirdim.
                            Kursni yakunlab, Frontend Developer yo'nalishi bo'yicha diplomga ega
                            bo'ldim.</p>
                        <img src="/about.jfif" alt="img" />

                    </div>
                </div>

            </div>
            <div className="edu" id='edu'>
                <div className="container">
                    <h2 className="edu__title">Ta'lim</h2>
                    <div className="edu__info">
                        <div className="edu__card">
                            <img src="/mk.jpg" alt="" />
                            <p className="card__text">Men hozirda umumta'lim maktabida tahsil olaman. Maktabda turli fanlar bo'yicha bilimlarimni oshirib, yangi bilim va ko'nikmalarni egallab bormoqdaman. Ta'lim jarayonida mas'uliyatli, intizomli va maqsad sari intiluvchan bo'lishni o'rgandim.</p>
                        </div>
                        <div className="edu__card">
                            <img src="/pro.png" alt="" className='pro' />
                            <p className="card__text">Men Proweb o'quv markazida Frontend dasturlash yo'nalishi bo'yicha tahsil oldim. O'quv jarayoni davomida zamonaviy veb texnologiyalar asoslarini o'rganib, amaliy loyihalar ustida ishladim. Bu davr menga mustaqil ishlash va yangi bilimlarni tez o'zlashtirish ko'nikmalarini berdi.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="purpose" id='purpose'>
                <div className="container">
                    <h2 className="pur__title">Maqsadlarim</h2>
                    <div className="pur__info">
                        <img src="/kkk.png" alt="" />
                        <p className="pur__text">Kelajakdagi maqsadim — o‘z sohamda yetuk mutaxassis bo‘lish va doimiy ravishda o‘z bilim va ko‘nikmalarimni rivojlantirib borish. Men zamonaviy texnologiyalarni chuqur o‘rganib, katta va foydali loyihalarda ishtirok etishni maqsad qilganman. Shuningdek, o‘z mehnatim orqali jamiyatga foyda keltirishni istayman.</p>
                    </div>

                </div>
            </div>
        </div>






    )
}

export default Home