let bookedSlots = ["a1", "b3"];

function checked(slot) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (bookedSlots.includes(slot)) {
                reject(`Slot ${slot} is already booked`);
            } else {
                resolve(`Slot ${slot} booked successfully`);
            }
        }, 2000);
    });
}

checked("a1")
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    });

checked("c2")
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    });

function pingserver(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const isServerUp = Math.random() > 0.5; 
            if (isServerUp) {
                resolve("Server is up and running");
            } else {
                reject("Server is down");
            }
        }, 2000);

    });
}
async function checkServer() {
    for (let i = 0; i < 5; i++) {
        try {
            const message = await pingserver();
            console.log(message);
            break;
        } catch (error) {
            if (i === 4) {
                console.log("Server is down after 5 attempts");
            } else {
                console.log(error);
            }
        }
    }
}
checkServer();

const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("btn");
const meals = document.getElementById("meals");

searchBtn.addEventListener("click", async () => {
    const mealName = searchInput.value.trim();
    if (mealName === "") {
        alert("Please enter a meal name");
        return;
    }
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`);
        const data = await response.json();
        meals.innerHTML = "";
        if (data.meals) {
            data.meals.forEach((meal) => {
                meals.innerHTML += `
                <div class="card">
                    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                    <h3>${meal.strMeal}</h3>
                </div>
                `;
            });
        } else {
            meals.innerHTML = "<h2>No meals found </h2>";
        }
    } catch (error) {
        console.log(error);
    }
});