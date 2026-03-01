function showLoading() {
    document.querySelector(".inner-loading-screen").classList.remove("d-none");
}

function hideLoading() {
    document.querySelector(".inner-loading-screen").classList.add("d-none");
}


// ((side bar))
let openCloseIcon = document.querySelector(".open-close-icon");
let sideBarMenu = document.querySelector(".side-bar-menu");
let sideBar = document.querySelector(".side_navbar")
let sideBarLinks = document.querySelectorAll(".side-bar-menu ul li");

openCloseIcon.addEventListener("click", function () {
    sideBarMenu.classList.toggle("show");
    sideBar.classList.toggle("show");

    if (openCloseIcon.classList.contains("fa-align-justify")) {
        openCloseIcon.classList.remove("fa-align-justify");
        openCloseIcon.classList.add("fa-x");
    } else {
        openCloseIcon.classList.remove("fa-x");
        openCloseIcon.classList.add("fa-align-justify");
    }
});

sideBarLinks.forEach(link => {
    link.addEventListener("click", function () {
        sideBarMenu.classList.remove("show");
        sideBar.classList.remove("show");
        openCloseIcon.classList.remove("fa-x");
        openCloseIcon.classList.add("fa-align-justify");
    });
});

//--------------------------------------------

// ((get meals from api))

let recipes = document.querySelector("#myRow");

async function getMeals() {
    showLoading()
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
    let recipesList = await res.json();
    hideLoading()
    console.log(recipesList);
    showMeals(recipesList);
}

//---------------------------------------------

// ((show meals))
function showMeals(recipesList) {
    let cartona = "";
    let meals = recipesList.meals;

    for (let i = 0; i < meals.length; i++) {
        cartona += `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3 p-3">
            <div class="meal rounded-2 cursor-pointer position-relative overflow-hidden " onclick="mealDetails(${meals[i].idMeal})">
                <img class="w-100" src="${meals[i].strMealThumb}" alt="">
                <div class="meal-layer d-flex align-items-center text-black p-2 position-absolute start-0 top-0 w-100 h-100">
                    <h3>${meals[i].strMeal}</h3>
                </div>
            </div>
        </div>`;
    }
    recipes.innerHTML = cartona;
}

getMeals();

//-----------------------------------------

// ((specific meal - meal details))

async function mealDetails(id) {
    showLoading()
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    let data = await res.json();
    hideLoading()
    let meal = data.meals[0];

    let ingredients = "";
    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            ingredients += `<li class="m-1">${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}</li>`;
        }
    }

    let tags = "";
    if (meal.strTags) {
        tags = meal.strTags.split(",").map(tag => `<li>${tag}</li>`).join("");
        //join => <li>Streetfood</li><li>Quick</li><li>Easy</li>
    }


    recipes.innerHTML = `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3 p-3">
                    <img class="w-100 rounded-3" src="${meal.strMealThumb}" alt="">
                    <h2>${meal.strMeal}</h2>
                </div>
                <div class="col-md-8">
                    <h2>Instructions</h2>
                    <p>${meal.strInstructions}</p>
                    <h3><span class="fw-bolder">Area : </span>${meal.strArea}</h3>
                    <h3><span class="fw-bolder">Category : </span>${meal.strCategory}</h3>
                    <h3>Recipes :</h3>
                    <ul class="rec-ul list-unstyled d-flex flex-wrap">
                        ${ingredients}
                    </ul>

                    <h3>Tags :</h3>
                    <ul class="tags-ul list-unstyled d-flex g-3 flex-wrap">
                        ${tags}
                    </ul>

                    <a target="_blank" href="${meal.strSource}" class="btn btn-success">Source</a>
                    <a target="_blank" href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>
                </div>
    `
}
//---------------------------------------------

// ((Search))

let searchLi = document.querySelector(".search")
// console.log(searchLi)

searchLi.addEventListener("click", function () {
    searchMeals()
})

async function searchMeals() {

    recipes.innerHTML = `
        <div class="row py-4 ">
                    <div class="col-md-6 ">
                        <input id="searchByName" class="form-control bg-transparent text-white"
                            type="text" placeholder="Search By Name">
                    </div>
                    <div class="col-md-6">
                        <input id="searchByLetter" maxlength="1"
                            class="form-control bg-transparent text-white" type="text"
                            placeholder="Search By First Letter">
                    </div>
                </div>

        <div id="searchResults" class="row py-4 g-4"></div>
    `


    let searchByName = document.getElementById("searchByName");
    let searchByLetter = document.getElementById("searchByLetter");
    let searchResults = document.getElementById("searchResults");


    //Search my name 
    searchByName.addEventListener("input", async function () {
        let mealName = this.value;
        if (mealName.length > 0) {
            showLoading()
            let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`);
            let data = await res.json();
            hideLoading()
            showSearchResults(data.meals);
        } else {
            searchResults.innerHTML = "";
        }
    });

    //Search by first letter
    searchByLetter.addEventListener("input", async function () {
        let mealFirstLetter = this.value;
        if (mealFirstLetter.length === 1) {
            showLoading()
            let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${mealFirstLetter}`);
            let data = await res.json();
            hideLoading()
            showSearchResults(data.meals);
        } else if (mealFirstLetter.length === 0) {
            searchResults.innerHTML = "";
        }
    });

    //show the result of search
    function showSearchResults(meals) {
        if (!meals) {
            searchResults.innerHTML = "<p class='text-white'>No meals found</p>";
            return;
        }

        let cartona = "";
        for (let meal of meals) {
            cartona += `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3 p-3">
            <div class="meal rounded-2 cursor-pointer position-relative overflow-hidden" onclick="mealDetails(${meal.idMeal})">
                <img class="w-100" src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <div class="meal-layer d-flex align-items-center text-black p-2 position-absolute start-0 top-0 w-100 h-100">
                    <h3>${meal.strMeal}</h3>
                </div>
            </div>
        </div>`;
        }
        searchResults.innerHTML = cartona;
    }
}

//-------------------------------------------------

//Categories

let categoryLi = document.querySelector(".categories")
// console.log(categoryLi)

categoryLi.addEventListener("click", function () {
    categoriesMeals()
})

async function categoriesMeals() {
    showLoading()
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
    let categoriesList = await res.json();
    hideLoading()
    let categories = categoriesList.categories;
    console.log(categoriesList.categories)
    let cartona = ""
    for (let i = 0; i < categories.length; i++) {
        cartona += `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3 p-3">
                    <div class="categ rounded-2 cursor-pointer" onclick="showSpecificCategory('${categories[i].strCategory}')">
                        <img class="w-100" src="${categories[i].strCategoryThumb}" alt="" srcset="">
                        <div class="categ-layer d-flex flex-column align-items-center justify-content-center text-center text-black p-2">
                            <h3>${categories[i].strCategory}</h3>
                            <p class="overflow-hidden">${categories[i].strCategoryDescription}</p>
                        </div>
                    </div>
                </div>
        `
    }
    recipes.innerHTML = cartona;
}

async function showSpecificCategory(categName) {
    showLoading()
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categName}`);
    let data = await res.json();
    hideLoading()
    console.log(data)

    showMeals(data)
}

//---------------------------------------------

//Areas

let areaLi = document.querySelector(".area")

areaLi.addEventListener("click", function () {
    areaMeals()
})

async function areaMeals() {
    showLoading()
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
    let areaList = await res.json();
    hideLoading()
    let area = areaList.meals;
    console.log(area)

    let cartona = ""
    for (let i = 0; i < area.length; i++) {
        cartona += `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3 p-3">
                    <div class="text-center cursor-pointer" onclick="showSpecificArea('${area[i].strArea}')">
                        <i class="fa-solid fa-house-laptop fa-4x"></i>
                        <h3 class="mt-2">${area[i].strArea}</h3>
                    </div>
                </div>
        `
    }
    recipes.innerHTML = cartona;
}

async function showSpecificArea(areaName) {
    showLoading()
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaName}`);
    let data = await res.json();
    hideLoading()
    showMeals(data)
}


//---------------------------------------------

//Ingredients

let ingrLi = document.querySelector(".ingredients")

ingrLi.addEventListener("click", function () {
    ingredientsMeals()
})

async function ingredientsMeals() {
    showLoading()
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
    let ingredientList = await res.json();
    hideLoading()
    let ingredient = ingredientList.meals;
    console.log(ingredient)

    let cartona = ""
    for (let i = 0; i < 20; i++) {
        cartona += `
                <div class="col-12 col-sm-6 col-md-4 col-lg-3 p-3">
                    <div class="text-center cursor-pointer" onclick="showSpecificIngr('${ingredient[i].strIngredient}')">
                        <i class="fa-solid fa-drumstick-bite fa-4x"></i>
                        <h3 class="mt-2">${ingredient[i].strIngredient}</h3>
                        <p>${ingredient[i].strDescription.slice(0, 100)}</p>
                    </div>
                </div>
        `
    }
    recipes.innerHTML = cartona;
}

async function showSpecificIngr(ingredientName) {
    showLoading()
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredientName}`);
    let data = await res.json();
    hideLoading()
    console.log(data)
    showMeals(data)
}

//--------------------------------------------------

//Contact Us

let contactLi = document.querySelector(".contactUs")

contactLi.addEventListener("click", function () {
    contactUS()
})

async function contactUS() {

    recipes.innerHTML = `
        <div class="contact vh-100 d-flex justify-content-center align-items-center">
                    <div class="container w-75 text-center">
                        <div class="row gy-4">
                            <div class="col-md-6">
                                <input id="nameInput" type="text" class="form-control"
                                    placeholder="Enter Your Name" oninput="validate(this)">
                                <div id="nameAlert" class="alert alert-danger w-100 mt-1 d-none">
                                    Special characters and numbers not allowed
                                </div>
                            </div>
                            <div class="col-md-6">
                                <input id="emailInput" type="email" class="form-control "
                                    placeholder="Enter Your Email" oninput="validate(this)">
                                <div id="emailAlert" class="alert alert-danger w-100 mt-1 d-none">
                                    Email not valid *exemple@yyy.zzz
                                </div>
                            </div>
                            <div class="col-md-6">
                                <input id="phoneInput" type="text" class="form-control "
                                    placeholder="Enter Your Phone" oninput="validate(this)">
                                <div id="phoneAlert" class="alert alert-danger w-100 mt-1 d-none">
                                    Enter valid Phone Number
                                </div>
                            </div>
                            <div class="col-md-6">
                                <input id="ageInput" type="number" class="form-control "
                                    placeholder="Enter Your Age" oninput="validate(this)">
                                <div id="ageAlert" class="alert alert-danger w-100 mt-1 d-none">
                                    Enter valid age
                                </div>
                            </div>
                            <div class="col-md-6">
                                <input id="passwordInput" type="password"
                                    class="form-control " placeholder="Enter Your Password" oninput="validate(this)">
                                <div id="passwordAlert" class="alert alert-danger w-100 mt-1 d-none">
                                    Enter valid password *Minimum eight characters, at least one letter and one number:*
                                </div>
                            </div>
                            <div class="col-md-6">
                                <input id="repasswordInput" type="password"
                                    class="form-control " placeholder="Repassword" oninput="validate(this)">
                                <div id="repasswordAlert" class="alert alert-danger w-100 mt-1 d-none">
                                    Enter valid repassword
                                </div>
                            </div>
                        </div>
                        <button id="submitBtn" disabled class="btn btn-outline-danger px-2 mt-4">Submit</button>
                    </div>
                </div>
    `
}

function validate(input) {
    const regex = {
        nameInput: {
            regex: /^[A-Za-z\s]{3,}$/,
            alert: "nameAlert"
        },
        emailInput: {
            regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            alert: "emailAlert"
        },
        phoneInput: {
            regex: /^(010|011|012|015)[0-9]{8}$/,
            alert: "phoneAlert"
        },
        ageInput: {
            regex: /^(1[0-9]|[2-9][0-9]|100)$/,
            alert: "ageAlert"
        },
        passwordInput: {
            regex: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
            alert: "passwordAlert"
        },
        repasswordInput: {
            match: "passwordInput",
            alert: "repasswordAlert"
        }
    };

    let rule = regex[input.id];
    let alert = document.getElementById(rule.alert);
    let isValid = false;

    if (rule.regex) {
        isValid = rule.regex.test(input.value);
    }
    if (rule.match) {
        let matchInput = document.getElementById(rule.match);
        isValid = (input.value === matchInput.value && input.value !== "");
    }


    if (isValid) {
        alert.classList.add("d-none")
    } else {
        alert.classList.remove("d-none");
    }

    validateSubmitBtn(regex);
}

function validateSubmitBtn(regex) {
    let allValid = true;

    for (let id in regex) {
        let alertId = regex[id].alert;
        if (!document.getElementById(alertId).classList.contains("d-none")) {
            allValid = false;
            break;
        }
    }

    let btn = document.getElementById("submitBtn");
    if (allValid) {
        btn.removeAttribute("disabled")
    } else {
        btn.setAttribute("disabled", true);
    }
}
