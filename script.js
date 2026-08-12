const card1 = document.getElementById("card1");
const card2 = document.getElementById("card2");
const card3 = document.getElementById("card3");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const userAgeInput = document.getElementById("userAge");
const heroBanner = document.getElementById("heroBanner");
const heroTitle = document.getElementById("heroTitle");
const heroDesc = document.getElementById("heroDesc");
const heroRating = document.getElementById("heroRating");
const ageOutput = document.getElementById("ageOutput");

const promoCodeInput = document.getElementById("promoCode");
const applyPromoBtn = document.getElementById("applyPromoBtn");
const promoOutput = document.getElementById("promoOutput");

const likeBtn = document.getElementById("likeBtn");
const likeOutput = document.getElementById("likeOutput");

let totalLikes = 0;
function showStrangerThings() {
let title = "STRANGER THINGS";
let desc = "A group of young friends in 1980s Indiana uncover supernatural mysteries and secret government experiments.";
let rating = "⭐⭐⭐⭐⭐ <span>4.9/5 stars rating</span>";
let userAge = Number(userAgeInput.value);

heroBanner.style.backgroundImage = "linear-gradient(90deg, rgba(11, 12, 16, 0.92) 35%, rgba(11, 12, 16, 0.4) 100%), url('stranger-things.jpg')";
heroTitle.innerText = title;
heroDesc.innerText = desc;
heroRating.innerHTML = rating;


if (userAge < 16 && userAge > 0) {
ageOutput.innerHTML = "<span style='color: #ff4d4d;'>⚠️ Warning: Viewing restricted for ages under 16!</span>";
} else if (userAge >= 16) {
ageOutput.innerHTML = "<span style='color: #46d369;'>✅ Content unlocked for your age!</span>";
} else {
ageOutput.innerHTML = "<em>(Enter your age at top right to check permission)</em>";
}
}


function showFriends() {
let title = "FRIENDS";
let desc = "Follows the hilarious personal and professional lives of six close friends living in Manhattan.";
let rating = "⭐⭐⭐⭐⭐ <span>5/5 stars rating</span>";
let userAge = Number(userAgeInput.value);

heroBanner.style.backgroundImage = "linear-gradient(90deg, rgba(11, 12, 16, 0.92) 35%, rgba(11, 12, 16, 0.4) 100%), url('friends.jpg')";
heroTitle.innerText = title;
heroDesc.innerText = desc;
heroRating.innerHTML = rating;

if (userAge < 13 && userAge > 0) {
ageOutput.innerHTML = "<span style='color: #ffbb00;'>⚠️ PG-13: Parental guidance suggested.</span>";
} else if (userAge >= 13) {
ageOutput.innerHTML = "<span style='color: #46d369;'>✅ Approved for all teen and adult viewers!</span>";
} else {
ageOutput.innerHTML = "<em>(Enter your age at top right to check permission)</em>";
}
}

function showSpiderman() {
let title = "MARVEL SPIDER-MAN";
let desc = "Peter Parker balances high school life with his responsibilities as the web-slinging superhero Spider-Man.";
let rating = "⭐⭐⭐⭐.5 <span>4.8/5 stars rating</span>";
let userAge = Number(userAgeInput.value);

heroBanner.style.backgroundImage = "linear-gradient(90deg, rgba(11, 12, 16, 0.92) 35%, rgba(11, 12, 16, 0.4) 100%), url('spiderman.jpg')";
heroTitle.innerText = title;
heroDesc.innerText = desc;
heroRating.innerHTML = rating;


if (userAge < 13 && userAge > 0) {
ageOutput.innerHTML = "<span style='color: #ffbb00;'>⚠️ PG-13: Superhero action rating.</span>";
} else if (userAge >= 13) {
ageOutput.innerHTML = "<span style='color: #46d369;'>✅ Approved for superhero fans!</span>";
} else {
ageOutput.innerHTML = "<em>(Enter your age at top right to check permission)</em>";
}
}

function searchShow() {
let query = searchInput.value.toLowerCase().trim();

if (query === "stranger" || query === "stranger things") {
showStrangerThings();
} else if (query === "friends") {
showFriends();
} else if (query === "spider" || query === "spiderman" || query === "spider-man") {
showSpiderman();
} else if (query === "") {
ageOutput.innerHTML = "<span style='color: #ffbb00;'>⚠️ Please type a show name to search!</span>";
} else {
heroTitle.innerText = "SHOW NOT FOUND";
heroDesc.innerText = "Sorry, '" + searchInput.value + "' is not in our library. Try searching for Stranger Things, Friends, or Spider-Man!";
heroRating.innerHTML = "";
heroBanner.style.backgroundImage = "linear-gradient(90deg, rgba(11, 12, 16, 0.95) 35%, rgba(11, 12, 16, 0.4) 100%), #12131a";
ageOutput.innerHTML = "";
}
}

function checkPromoCode() {
let code = promoCodeInput.value;
let normalPrice = 10;

if (code === "STREAM50") {
let discountedPrice = normalPrice * 0.5;
promoOutput.innerHTML = "🎉 Promo Applied! 50% Off Rental Price: $" + discountedPrice;
} else if (code === "FREEVIP") {
promoOutput.innerHTML = "🌟 VIP Code Applied! Rental Price: $0 (FREE ACCESS)";
} else if (code === "") {
promoOutput.innerHTML = "⚠️ Please enter a promo code first!";
} else {
promoOutput.innerHTML = "❌ Invalid Promo Code. Try 'STREAM50' or 'FREEVIP'.";
}
}


function addLike() {
totalLikes = totalLikes + 1;
let badge = "";

if (totalLikes >= 5) {
badge = " 🔥 (ULTIMATE BLOCKBUSTER!)";
} else if (totalLikes >= 3) {
badge = " ⭐ (TRENDING HOT!)";
} else {
badge = " 👍 (Getting Popular)";
}

likeOutput.innerHTML = "Total Likes: " + totalLikes + badge;
}

card1.addEventListener("click", showStrangerThings);
card2.addEventListener("click", showFriends);
card3.addEventListener("click", showSpiderman);

searchBtn.addEventListener("click", searchShow);
applyPromoBtn.addEventListener("click", checkPromoCode);
likeBtn.addEventListener("click", addLike);