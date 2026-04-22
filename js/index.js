let country = "Nicaragua";

let result = document.getElementById("result");
let image = document.getElementById("image");

if (country === "Guatemala") {
    result.textContent = "The typical food from Guatemala are: tamales.";
    image.src = "https://familiakitchen.com/wp-content/uploads/2021/12/iStock-1089144490-tamales-2-1024x683.jpg";
}
else if (country === "El Salvador") {
    result.textContent = "The typical food from El Salvador are: pupusas.";
    image.src = "https://cdn7.kiwilimon.com/recetaimagen/2806/25790.jpg";
}
else if (country === "Honduras") {
    result.textContent = "The typical food from Honduras are: baleadas.";
    image.src = "https://media-cdn.tripadvisor.com/media/photo-m/1280/16/4d/ec/4f/quesadilla-texana.jpg";
}
else if (country === "Nicaragua") {
    result.textContent = "The typical food from Nicaragua is: gallo pinto.";
    image.src = "https://blog.amigofoods.com/wp-content/uploads/2019/03/bandeja-paisa.jpg";
}
else if (country === "Costa Rica") {
    result.textContent = "The typical food from Costa Rica is: gallo pinto.";
    image.src = "https://recetasdelatinoamerica.com/wp-content/uploads/2025/02/Gallo-Pinto-costarricense.png";
}
else {
    result.textContent = "That country is not in the list pipipi.";
    image.src = "";
}