const btnOne = document.querySelector('#one');
const btnTwo = document.querySelector('#two');
const image = document.querySelector("#myImage");
const par = document.querySelector("h2");
const content = document.querySelector("#image-container");
gsap.to("h1", {rotation: 360});
gsap.to("#animate", {y: -25, duration: 2});
gsap.to("#image-container", {rotation:"+=360", transformOrigin:"left", duration: 3});

btnOne.addEventListener("click", ocean);
function ocean(){
  image.setAttribute("src", "./btn-one-image.png");
  image.setAttribute("id", "oneImage");
  btnOne.innerHTML = ("Активний");
  btnTwo.innerHTML = ("Релакс");
  par.innerHTML = ("Який відпочинок тобі до вподоби???");
  btnOne.addEventListener("click", activeSea);
  btnTwo.addEventListener("click", relaxSea)
}
function activeSea(){
  image.style = "display: none";
  par.innerHTML = ("Місцe де кожен зловить хвилю...");
  content.innerHTML = 
  ("<ul><li>Каркавелуш, Португалія</li><li>Ерісейра, Португалія</li><li>Агадір, Марокко</li><li>Дахаб, Єгипет</li><li>Таїті, Французька Полінезія</li> </ul>");
  btnOne.style = "display: none";
  btnTwo.style = "display: none";
}
function relaxSea(){
  image.style = "display: none";
  par.innerHTML = ("Широкі пісчані пляжі, смачна їжа, спокій та насолода...");
  content.innerHTML = 
  ("<ul><li>Шарм-ель-Шейх, Єгипет</li><li>Форментера, Іспанія</li><li>Сицилія, Італія</li><li>півострів Пелопоннес, Греція</li><li>Корсіка, Франція</li> </ul>");
  btnOne.style = "display: none";
  btnTwo.style = "display: none";
}

btnTwo.addEventListener("click", mountine);
function mountine(){
  image.setAttribute("src", "./btn-two-image.png");
  image.setAttribute("id", "oneImage");
  btnOne.innerHTML = ("Активний");
  btnTwo.innerHTML = ("Релакс");
  par.innerHTML = ("Який відпочинок тобі до вподоби???");
  btnOne.addEventListener("click", activeMountine);
  btnTwo.addEventListener("click", relaxMountine)
}
function activeMountine(){
  image.style = "display: none";
  par.innerHTML = ("Підкорюй вершини...");
  content.innerHTML = 
  ("<ul><li>Юлійські альпи, Словенія</li><li>Динарські альпи, Хорватія</li><li>Рахів, Україна</li><li>Татри, Польща</li><li>Вале, Швейцарія</li> </ul>");
  btnOne.style = "display: none";
  btnTwo.style = "display: none";
}
function relaxMountine(){
  image.style = "display: none";
  par.innerHTML = ("Блакитні озера, смачна їжа, спокій та насолода...");
  content.innerHTML = 
  ("<ul><li>Кампороссо, Італія</li><li>Буковель, Україна</li><li>Братислава, Словаччина</li><li>Татри, Польща</li><li>Вальс Терме, Швейцарія</li> </ul>");
  btnOne.style = "display: none";
  btnTwo.style = "display: none";
}

