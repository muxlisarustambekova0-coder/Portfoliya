import React, { useState } from 'react';
import './Pages.scss';

function Skills() {
  const info = [
    {
      img: "https://www.svgrepo.com/show/452228/html-5.svg",
      text: "HTML (HyperText Markup Language) — veb-sahifalarni yaratish uchun mo‘ljallangan standart belgilash tilidir. HTML internetdagi deyarli barcha veb-saytlarning asosini tashkil etadi. Ushbu til yordamida veb-sahifaning tuzilishi, matnlari, rasmlari, jadvallari, havolalari va boshqa elementlari joylashtiriladi."
    },
    {
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/CSS3_logo.svg/1280px-CSS3_logo.svg.png",
      text: "CSS (Cascading Style Sheets) — veb-sahifalarning tashqi ko‘rinishini bezash va dizaynini boshqarish uchun mo‘ljallangan uslublar tilidir. CSS yordamida HTML elementlarining ranglari, o‘lchamlari, joylashuvi, shriftlari, fonlari va boshqa vizual xususiyatlari belgilanadi. Agar HTML sahifaning tuzilishini yaratsa, CSS ushbu tuzilishga estetik ko‘rinish beradi."
    },
    {
      img: "https://static.vecteezy.com/system/resources/previews/027/127/463/original/javascript-logo-javascript-icon-transparent-free-png.png",
      text: "JavaScript — veb-dasturlashda keng qo‘llaniladigan dasturlash tili bo‘lib, veb-sahifalarga interaktivlik va dinamik funksiyalar qo‘shish imkonini beradi. HTML sahifaning tuzilishini, CSS esa uning dizaynini belgilasa, JavaScript foydalanuvchi bilan o‘zaro aloqani ta’minlaydi. Ushbu til yordamida tugmalar bosilganda ma’lum amallarni bajarish, ma’lumotlarni tekshirish, animatsiyalar yaratish va server bilan ma’lumot almashish mumkin."
    },
    {
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/500px-React-icon.svg.png",
      text: "React — foydalanuvchi interfeyslarini (User Interface) yaratish uchun mo‘ljallangan zamonaviy JavaScript kutubxonasi hisoblanadi. U interaktiv va dinamik veb-ilovalarni ishlab chiqishda keng qo‘llaniladi. React dastlab 2013-yilda Meta (o‘sha paytdagi Facebook) kompaniyasi tomonidan ishlab chiqilgan bo‘lib, bugungi kunda dunyodagi eng mashhur frontend texnologiyalaridan biri hisoblanadi."
    },
    {
      img: "https://downloads.marketplace.jetbrains.com/files/11449/902925/icon/default.png",
      text: "SCSS (Sassy Cascading Style Sheets) — CSS ning kengaytirilgan va takomillashtirilgan versiyasi bo‘lib, veb-sahifalarning dizaynini yaratish jarayonini soddalashtirish va kodlarni yanada tartibli yozish imkonini beradi. SCSS SASS (Syntactically Awesome Style Sheets) preprotsessorining eng ommabop sintaksisi hisoblanadi. U CSS bilan to‘liq mos keladi va qo‘shimcha imkoniyatlarni taqdim etadi."
    },
    {
      img: "https://avatars.mds.yandex.net/i?id=d612f303294d6606cef2bcff4ba5a3ef653c2b92-12753081-images-thumbs&n=13",
      text: "GitHub — dasturiy ta’minot loyihalarini saqlash, boshqarish va hamkorlikda ishlab chiqish uchun mo‘ljallangan onlayn platformadir. U Git versiya boshqaruv tizimi asosida ishlaydi va dasturchilarga kodlarni saqlash, o‘zgarishlarni kuzatish hamda jamoaviy ishlash imkonini beradi. GitHub bugungi kunda dunyodagi eng yirik kod hosting platformalaridan biri hisoblanadi."
    },
    {
      img: "https://3.bp.blogspot.com/-xhNpNJJyQhk/XIe4GY78RQI/AAAAAAAAItc/ouueFUj2Hqo5dntmnKqEaBJR4KQ4Q2K3ACK4BGAYYCw/s1600/logo%2Bgit%2Bicon.png",
      text: "Git — bu dasturiy ta’minot loyihalarida kodlarning versiyalarini boshqarish uchun mo‘ljallangan taqsimlangan (distributed) versiya nazorati tizimidir. U dasturchilarga koddagi o‘zgarishlarni kuzatish, oldingi versiyalarga qaytish va bir nechta ishlab chiquvchilar bilan birgalikda samarali ishlash imkonini beradi. Git zamonaviy dasturlash jarayonining muhim va ajralmas vositalaridan biri hisoblanadi."
    },
    {
      img: "https://www.svgrepo.com/show/452202/figma.svg",
      text: "Figma — bu foydalanuvchi interfeysi (UI) va foydalanuvchi tajribasi (UX) dizaynini yaratish uchun mo‘ljallangan zamonaviy onlayn grafik dizayn vositasidir. U veb-brauzer orqali ishlaydi va dizaynerlarga real vaqt rejimida hamkorlikda ishlash imkonini beradi. Figma hozirgi kunda veb va mobil ilovalar dizaynini ishlab chiqishda eng keng qo‘llaniladigan platformalardan biri hisoblanadi."
    }


  ];

  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex(index => (index + 1) % info.length);
  };

  const back = () => {
    setIndex(index => (index === 0 ? info.length - 1 : index - 1));
  };

  return (
    <div className="skills">
      <div className="container">
        <button className="skills__btn" onClick={back}>
          <img src="/left-arrow.png" alt="left" className='skills__arrow'/>
        </button>

        <div className="intro">
          <img
            src={info[index].img}
            alt={info[index].text}
            style={{ width: 300, height: 300 }}
          />
          <p className="skills__text">{info[index].text}</p>
        </div>

        <button className="skills__btn" onClick={next}>
          <img src="/right-arrow.png" alt="right" className='skills__arrow'/>
        </button>
      </div>
    </div>
  );
}

export default Skills;