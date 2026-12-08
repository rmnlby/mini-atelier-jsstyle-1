const title = document.querySelector(".title");
console.log(title);

title.textContent = "Profil de Kuro";

const avatar = document.querySelector(".avatar");
avatar.src = "https://placecats.com/201/200";
avatar.alt = "Kuro, un chat pas roux normalement";

const biography = document.querySelector(".bio");
biography.textContent = "Image non contractuel d'un chat qui me réveille toutes les heures, voir toutes les trentes minutes de 2h du matin à 5h";

const skill = document.querySelectorAll(".skills li");
skill.forEach((item) => {
    item.classList.add("highlight");
})

title.style.color = "steelblue";
title.style.textAlign = "center";