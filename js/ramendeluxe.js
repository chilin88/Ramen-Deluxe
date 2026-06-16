console.log("Ramen Deluxe")

var misoButton = document.querySelector("#miso");
var shoyuButton = document.querySelector("#shoyu");
var spicyButton = document.querySelector("#spicy");
var shioButton = document.querySelector("#shio");

var chickenButton = document.querySelector("#chicken");
var porkButton = document.querySelector("#pork");
var shrimpButton = document.querySelector("#shrimp");
var veggiesButton = document.querySelector("#veggies");

var eggButton = document.querySelector("#egg");
var bambooButton = document.querySelector("#bamboo");
var cornButton = document.querySelector("#corn");
var mushroomButton = document.querySelector("#mushroom");
var pakchoiButton = document.querySelector("#pakchoi");
var noriButton = document.querySelector("#nori");

var soupBlank = document.querySelector("#soup");
var imgPlaceholder = document.querySelector("#imgplaceholder");
var addTopping1 = document.querySelector("#imgplaceholder1");
var addTopping2 = document.querySelector("#imgplaceholder2");
var addTopping3 = document.querySelector("#imgplaceholder3");
var addTopping4 = document.querySelector("#imgplaceholder4");
var addTopping5 = document.querySelector("#imgplaceholder5");
var addTopping6 = document.querySelector("#imgplaceholder6");

var ramenStatus = "blank";

function veranderSoup(soup) {
  if(ramenStatus == soup) {
    soupBlank.src = "images/ramenbowl_large.png";
    ramenStatus = "blank";
  } else {
    ramenStatus = soup;
    soupBlank.src = soup;
  }
}; 

misoButton.addEventListener("click", function() {
  veranderSoup("images/miso_large.png");
});

shoyuButton.addEventListener("click", function() {
  veranderSoup("images/shoyu_large.png");
});

spicyButton.addEventListener("click", function() {
  veranderSoup("images/spicy_large.jpg");
});

shioButton.addEventListener("click", function() {
  veranderSoup("images/shio_large.png");
});

function veranderProtein (imgplaceholder) {
  if(ramenStatus == imgplaceholder) {
    imgPlaceholder.src = "images/img_placeholder.png";
    ramenStatus = "blank";
  } else {
    ramenStatus = imgplaceholder;
    imgPlaceholder.src = imgplaceholder;
  }
}; 

chickenButton.addEventListener("click", function() {
  veranderProtein("images/chicken_large.png");
});

porkButton.addEventListener("click", function() {
  veranderProtein("images/pork_large.png");
});

shrimpButton.addEventListener("click", function() {
  veranderProtein("images/shrimp_large.png");
});

veggiesButton.addEventListener("click", function() {
  veranderProtein("images/veggies_large.png");
});

/**egg */
function veranderTopping (imgplaceholder1) {
  if(ramenStatus == imgplaceholder1) {
    addTopping1.src = "images/img_placeholder.png";
    ramenStatus = "blank";
  } else {
    ramenStatus = imgplaceholder1;
    addTopping1.src = imgplaceholder1;
  }
}; 

eggButton.addEventListener("click", function() {
  veranderTopping("images/egg_large.png");
});

/**bamboo */
function veranderTopping (imgplaceholder2) {
  if(ramenStatus == imgplaceholder2) {
    addTopping2.src = "images/img_placeholder.png";
    ramenStatus = "blank";
  } else {
    ramenStatus = imgplaceholder2;
    addTopping2.src = imgplaceholder2;
  }
}; 

bambooButton.addEventListener("click", function() {
  veranderTopping("images/bamboo_large.png");
});

/**corn */
function veranderTopping (imgplaceholder3) {
  if(ramenStatus == imgplaceholder3) {
    addTopping3.src = "images/img_placeholder.png";
    ramenStatus = "blank";
  } else {
    ramenStatus = imgplaceholder3;
    addTopping3.src = imgplaceholder3;
  }
}; 

cornButton.addEventListener("click", function() {
  veranderTopping("images/corn_large.png");
});

/**mushroom */
function veranderTopping (imgplaceholder4) {
  if(ramenStatus == imgplaceholder4) {
    addTopping4.src = "images/img_placeholder.png";
    ramenStatus = "blank";
  } else {
    ramenStatus = imgplaceholder4;
    addTopping4.src = imgplaceholder4;
  }
}; 

mushroomButton.addEventListener("click", function() {
  veranderTopping("images/mushroom_large.png");
});

/**pakchoi */
function veranderTopping (imgplaceholder5) {
  if(ramenStatus == imgplaceholder5) {
    addTopping5.src = "images/img_placeholder.png";
    ramenStatus = "blank";
  } else {
    ramenStatus = imgplaceholder5;
    addTopping5.src = imgplaceholder5;
  }
}; 

pakchoiButton.addEventListener("click", function() {
  veranderTopping("images/pakchoi_large.png");
});

/**nori */
function veranderTopping (imgplaceholder6) {
  if(ramenStatus == imgplaceholder6) {
    addTopping6.src = "images/img_placeholder.png";
    ramenStatus = "blank";
  } else {
    ramenStatus = imgplaceholder6;
    addTopping6.src = imgplaceholder6;
  }
}; 

noriButton.addEventListener("click", function() {
  veranderTopping("images/nori_large.png");
});