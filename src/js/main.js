/**
 * NutriPlan - Main Entry Point
 *
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

// document.getElementById("meal-details").style.display="none"
// document.getElementById("products-section").style.display = "none";
// document.getElementById("foodlog-section").style.display = "none";




// document
//   .getElementById("recipes-grid").addEventListener("click", function () {
//     document.getElementById("meal-details").style.display = "none";
//   });


document
  .getElementById("mealandRecipes")
  .addEventListener("click", function () {
    document.getElementById("meal-details").style.display = "block";
    document.getElementById("all-recipes-section").style.display = "block";
    document.getElementById("meal-categories-section").style.display = "block";
    document.getElementById("search-filters-section").style.display = "block";
    document.getElementById("products-section").style.display = "none";
    document.getElementById("foodlog-section").style.display = "none";

    document.getElementById("header").innerHTML = `
  
  <div class="px-8 py-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-4 flex-1">
              <button id="header-menu-btn" aria-label="Toggle menu">
                <i class="fa-solid fa-bars"></i>
              </button>
              <div>
                <h1 class="text-2xl font-bold text-gray-900">
                  Meals & Recipes
                </h1>
                <p class="text-sm text-gray-500 mt-1">
                  Discover delicious and nutritious recipes tailored for you
                </p>
              </div>
            </div>
          </div>
        </div>
  `;

    document
      .getElementById("mealandRecipes")
      .classList.add("bg-emerald-50", "text-emerald-700");
    document
      .getElementById("productscaner")
      .classList.remove("bg-emerald-50", "text-emerald-700");
    document
      .getElementById("foodlog")
      .classList.remove("bg-emerald-50", "text-emerald-700");
  });

document.getElementById("productscaner").addEventListener("click", function () {
  document.getElementById("meal-details").style.display = "none";
  document.getElementById("all-recipes-section").style.display = "none";
  document.getElementById("meal-categories-section").style.display = "none";
  document.getElementById("search-filters-section").style.display = "none";
  document.getElementById("products-section").style.display = "block";
  document.getElementById("products-count").style.display = "block";
  document.getElementById("products-grid").style.display = "none";
  document.getElementById("foodlog-section").style.display = "none";

  document.getElementById("header").innerHTML = `
  
   <div class="px-8 py-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-4 flex-1">
              <button id="header-menu-btn" aria-label="Toggle menu">
                <i class="fa-solid fa-bars"></i>
              </button>
              <div>
                <h1 class="text-2xl font-bold text-gray-900">
                 Product Scanner
                </h1>
                <p class="text-sm text-gray-500 mt-1">
                  Search packaged foods by name or barcode
                </p>
              </div>
            </div>
          </div>
        </div>
  `;

  //

  document
    .getElementById("productscaner")
    .classList.add("bg-emerald-50", "text-emerald-700");
  document
    .getElementById("foodlog")
    .classList.remove("bg-emerald-50", "text-emerald-700");
  document
    .getElementById("mealandRecipes")
    .classList.remove("bg-emerald-50", "text-emerald-700");
});

document.getElementById("foodlog").addEventListener("click", function () {
  document.getElementById("meal-details").style.display = "none";
  document.getElementById("all-recipes-section").style.display = "none";
  document.getElementById("meal-categories-section").style.display = "none";
  document.getElementById("search-filters-section").style.display = "none";
  document.getElementById("products-section").style.display = "none";
  document.getElementById("products-count").style.display = "none";
  document.getElementById("products-grid").style.display = "none";
  document.getElementById("foodlog-section").style.display = "";

  //

  document.getElementById("header").innerHTML = `
  
   <div class="px-8 py-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-4 flex-1">
              <button id="header-menu-btn" aria-label="Toggle menu">
                <i class="fa-solid fa-bars"></i>
              </button>
              <div>
                <h1 class="text-2xl font-bold text-gray-900">
                 Food Log
                </h1>
                <p class="text-sm text-gray-500 mt-1">
                 Track your daily nutrition and food intake
                </p>
              </div>
            </div>
          </div>
        </div>
  `;

  document
    .getElementById("foodlog")
    .classList.add("bg-emerald-50", "text-emerald-700");
  document.getElementById("produtscaner").classList.remove("bg-emerald-50", "text-emerald-700");
  document
    .getElementById("mealandRecipes")
    .classList.remove("bg-emerald-50", "text-emerald-700");
});

//  This is another point ....

const resCount = document.getElementById("recipes-count");
const allResSection = document.getElementById("all-recipes-section");
const gridBtn = document.getElementById("grid-view-btn");
const categoriesGrid = document.getElementById("categories-grid");
const productSection = document.getElementById("products-section");
const productCategory = document.getElementById("product-categories");
const foodlogSection = document.getElementById("foodlog-section");
const foodlogDate = document.getElementById("foodlog-date");
   const input = document.getElementById("product-search-input");
const searchBtn = document.getElementById("search-product-btn");
const barCode = document.getElementById("barcode-input");
const lookUp = document.getElementById("lookup-barcode-btn");
  
  
  searchBtn.addEventListener("click", function () {
     console.log(input.value);
})

 








allRecipes("chicken");

async function allRecipes(meal) {
  let response = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/search?q=chicken&page=1&limit=25${meal}`,
  );

  if (response.ok) {
    let data = await response.json();

    console.log(data.results);

   let allResults = data.results;

    displayRecipes(allResults);
  }
}

document.getElementById("recipes-grid").addEventListener("click",function(){
    console.log("helo");
    
  document.getElementById("meal-details").style.display = "block"
   
            
  // showDetails();
});


async function showDetails(id) {
  let response = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/52772${id}`,
  );

  if (response.ok) {
    let data = await response.json();
    console.log(data.result);
  }

  showDetails(id);
}


function displayRecipes(list) {
  let Box = ``;

  for (let i = 0; i < list.length; i++) {
    Box += `
    
           <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${list[i].id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${list[i].thumbnail}"
                  alt="${list[i].title}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                   ${list[i].name}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                   ${list[i].area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${list[i].category}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${list[i].instructions}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${list[i].category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                   ${list[i].area}
                  </span>
                </div>
              </div>
            </div>
    
    `;
  }

  resGrid.innerHTML = Box;
}


/*******************************/


/&&&&&&&&&&&&/;

getArea();
let allresultsArea;
async function getArea() {
  let response = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/areas",
  );
  if (response.ok) {
    let data = await response.json();
    console.log(data.results);
    allresultsArea = data.results;
    diplayArea();
  }
}

//  ******************************* another point/
function diplayArea() {
  cartona = ``;

  for (let i = 0; i < allresultsArea.length; i++) {
    cartona += `
    
          
          

            <button id="areaBtn"
              class=" gap-3 px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
            >
              ${allresultsArea[i].name}
            </button>
         
    
    `;
  }
  areaBtn.innerHTML = cartona;
}

// /**********/another point

getCategry();
let allRes;
async function getCategry() {
  let response = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/categories",
  );

  if (response.status === 200) {
    let data = await response.json();
    console.log(data.results);

    allRes = data.results;
    dispalyCategories();
  }
}

function dispalyCategories() {
  cartona = ``;

  for (let i = 0; i < allRes.length; i++) {
    let cardClass =
      "bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200 hover:border-emerald-400";
    let iconClass = "bg-gradient-to-br from-emerald-400 to-green-500";

    if (allRes[i].name == "Beef") {
      cardClass =
        "bg-gradient-to-br from-red-50 to-rose-50 border-red-200 hover:border-red-400";
      iconClass = "bg-gradient-to-br from-red-500 to-rose-600";
    } else if (allRes[i].name == "Chicken" || allRes[i].name === "Lamb") {
      cardClass = "bg-gradient-to-br from-orange-50 to-amber-50";
      iconClass = "bg-gradient-to-br from-amber-500 to-yellow-500";
    } else if (allRes[i].name == "Seafood") {
      cardClass =
        "bg-gradient-to-br from-blue-50 to-sky-50 border-blue-200 hover:border-blue-400";
      iconClass = "bg-gradient-to-br from-blue-500 to-sky-500";
    }

    cartona += `
     <div
              class="category-card ${cardClass} rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${allRes[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 ${iconClass} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid fa-drumstick-bite"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${allRes[i].name}</h3>
                </div>
              </div>
            </div>
        </div>
            </div>
    `;
  }
  categoriesGrid.innerHTML = cartona;
}

/************/
BrowseCategory();
let allBrowseGateg;
async function BrowseCategory() {
  let response = await fetch(
    "https://nutriplan-api.vercel.app/api/products/categories",
  );

  if (response.ok === true) {
    let data = await response.json();
    console.log(data.results);
    allBrowseGateg = data.results;
    displaybyCateg();
  }
}

function displaybyCateg() {
  cartona = ``;

  for (let i = 0; i < allBrowseGateg.length; i++) {
    cartona += `
    <button class="product-category-btn flex-shrink-0 px-5 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all" data-category="breakfast_cereals">
            <i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-wheat-awn" data-prefix="fas" data-icon="wheat-awn" role="img" viewBox="0 0 576 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M79.7 234.6c6.2-4.1 14.7-3.4 20.1 2.1l46.1 46.1 6.1 6.7c19.7 23.8 26.3 55 19.2 83.9 31.7-7.7 66.2 1 90.6 25.3l46.1 46.1c6.2 6.2 6.2 16.4 0 22.6l-7.4 7.4c-37.5 37.5-98.3 37.5-135.8 0L134.1 444.3 49.4 529c-9.4 9.4-24.5 9.4-33.9 0-9.4-9.4-9.4-24.6 0-33.9l84.7-84.7-30.5-30.5c-37.5-37.5-37.5-98.3 0-135.7l7.4-7.4 2.5-2.1zm104-104c6.2-4.1 14.7-3.4 20.1 2.1l46.1 46.1 6.1 6.7c19.7 23.8 26.3 55 19.2 83.9 31.7-7.7 66.2 1 90.6 25.3l46.1 46.1c6.2 6.2 6.2 16.4 0 22.6l-7.4 7.4c-37.5 37.5-98.3 37.5-135.8 0l-94.9-94.9c-37.5-37.5-37.5-98.3 0-135.7l7.4-7.4 2.5-2.1zM495.2 15c9.4-9.4 24.6-9.4 34 0 8.8 8.8 9.3 22.7 1.6 32.2L529.2 49 414.7 163.4c7.7 1 15.2 3 22.5 5.9L495.5 111c9.4-9.4 24.6-9.4 34 0 8.8 8.8 9.3 22.7 1.6 32.1l-1.7 1.8-52.7 52.7 39 39c6.2 6.2 6.2 16.4 0 22.6l-7.4 7.4c-37.5 37.5-98.3 37.5-135.8 0l-94.9-94.9c-37.5-37.5-37.5-98.3 0-135.7l7.4-7.4 2.5-2.1c6.2-4.1 14.7-3.4 20.1 2.1l39 39 52.7-52.7c9.4-9.4 24.6-9.4 34 0 8.8 8.8 9.3 22.7 1.6 32.1l-1.7 1.8-58.3 58.3c2.8 7.1 4.7 14.5 5.7 22.1L495.2 15z"></path></svg></i>Breakfast Cereals
        </button>

        <button class="product-category-btn flex-shrink-0 px-5 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all" data-category="beverages">
            <i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-bottle-water" data-prefix="fas" data-icon="bottle-water" role="img" viewBox="0 0 320 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M112-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0C94.3 32 80 17.7 80 0s14.3-32 32-32zM16 144c0-35.3 28.7-64 64-64l160 0c35.3 0 64 28.7 64 64 0 24.1-13.3 45.1-33 56 19.7 10.9 33 31.9 33 56s-13.3 45.1-33 56c19.7 10.9 33 31.9 33 56s-13.3 45.1-33 56c19.7 10.9 33 31.9 33 56 0 35.3-28.7 64-64 64L80 544c-35.3 0-64-28.7-64-64 0-24.1 13.3-45.1 33-56-19.7-10.9-33-31.9-33-56s13.3-45.1 33-56c-19.7-10.9-33-31.9-33-56s13.3-45.1 33-56c-19.7-10.9-33-31.9-33-56z"></path></svg></i>Beverages
        </button>
       <button class="product-category-btn flex-shrink-0 px-5 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all" data-category="snacks">
            <i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-cookie" data-prefix="fas" data-icon="cookie" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M247.2 17c-22.1-3.1-44.6 .9-64.4 11.4l-74 39.5C89.1 78.4 73.2 94.9 63.4 115L26.7 190.6c-9.8 20.1-13 42.9-9.1 64.9l14.5 82.8c3.9 22.1 14.6 42.3 30.7 57.9l60.3 58.4c16.1 15.6 36.6 25.6 58.7 28.7l83 11.7c22.1 3.1 44.6-.9 64.4-11.4l74-39.5c19.7-10.5 35.6-27 45.4-47.2l36.7-75.5c9.8-20.1 13-42.9 9.1-64.9l-14.6-82.8c-3.9-22.1-14.6-42.3-30.7-57.9L388.9 57.5c-16.1-15.6-36.6-25.6-58.7-28.7L247.2 17zM208 144a32 32 0 1 1 0 64 32 32 0 1 1 0-64zM144 336a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm224-64a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"></path></svg></i>Snacks
        </button>
             <button class="product-category-btn flex-shrink-0 px-5 py-3 bg-gradient-to-r from-sky-400 to-blue-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all" data-category="dairy">
            <i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-cheese" data-prefix="fas" data-icon="cheese" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M512 240.2l0 15.8-512 0c0-20 10-38.7 26.6-49.8L274.9 40.7c8.6-5.7 18.6-8.7 28.9-8.7 115 0 208.2 93.2 208.2 208.2zm0 63.8l0 112c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64l0-112 512 0z"></path></svg></i>Dairy Products
        </button>
            <button class="product-category-btn flex-shrink-0 px-5 py-3 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all" data-category="fruits">
            <i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-apple-whole" data-prefix="fas" data-icon="apple-whole" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M224 112c-8.8 0-16-7.2-16-16l0-16c0-44.2 35.8-80 80-80l16 0c8.8 0 16 7.2 16 16l0 16c0 44.2-35.8 80-80 80l-16 0zM0 288c0-76.3 35.7-160 112-160 27.3 0 59.7 10.3 82.7 19.3 18.8 7.3 39.9 7.3 58.7 0 22.9-8.9 55.4-19.3 82.7-19.3 76.3 0 112 83.7 112 160 0 128-80 224-160 224-16.5 0-38.1-6.6-51.5-11.3-8.1-2.8-16.9-2.8-25 0-13.4 4.7-35 11.3-51.5 11.3-80 0-160-96-160-224z"></path></svg></i>Fruits
        </button>
             <button class="product-category-btn flex-shrink-0 px-5 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all" data-category="vegetables">
            <i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-carrot" data-prefix="fas" data-icon="carrot" role="img" viewBox="0 0 640 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M453.1-36.7L440.9-24.6c-31.2 31.2-31.2 81.9 0 113.1 15.6 15.6 31.2 31.2 46.9 46.9 31.2 31.2 81.9 31.2 113.1 0l12.1-12.1c6.2-6.2 6.2-16.4 0-22.6L600.9 88.6c-31.2-31.2-81.9-31.2-113.1 0 31.2-31.2 31.2-81.9 0-113.1L475.7-36.7c-6.2-6.2-16.4-6.2-22.6 0zM331.6 96c-45.2 0-87.1 20.4-115 54.3L273.3 207c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0L191.6 193.2 67.2 466.8c-5.5 12.1-2.9 26.4 6.5 35.9s23.7 12 35.9 6.5l141.6-64.4-43.8-43.8c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l56.5 56.5 95.3-43.3c53.1-24.1 87.2-77.1 87.2-135.5 0-82.2-66.6-148.8-148.8-148.8z"></path></svg></i>Vegetables
        </button>
          
    `;
  }

  productCategory.innerHTML = cartona;
}

function setTodayDate() {
  const foodlogDate = document.getElementById("foodlog-date");
  if (!foodlogDate) return;

  const today = new Date();

  const options = {
    weekday: "long",
    month: "short",
    day: "numeric",
  };

  const formattedDate = today.toLocaleDateString("en-US", options);

  foodlogDate.textContent = formattedDate;
}

setTodayDate();

const listBtn = document.getElementById("list-view-btn");
 const resGrid = document.getElementById("recipes-grid");
listBtn.addEventListener("click", function () {
  console.log("hello");

    resGrid.classList.remove("grid", "grid-cols-4", "gap-5");
  resGrid.classList.add("grid", "grid-cols-2", "gap-4");
  
  listBtn.classList.add( "px-3", "py-1.5", "bg-white",  "shadow-sm");
});



gridBtn.addEventListener("click", function () {
  console.log("hi");
  resGrid.classList.remove("grid", "grid-cols-2", "gap-4");
  resGrid.classList.add("grid", "grid-cols-4", "gap-5");
  gridBtn.classList.add("px-3", "py-1.5", "rounded-md", "rounded-md", "shadow-sm",);
 
});