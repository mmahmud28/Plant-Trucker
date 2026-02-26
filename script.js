// =====================
// 1️⃣ Element Selection

let total = document.getElementById("total");
let therivilingCount = document.getElementById("theriviling-count");
let strugalingCounter = document.getElementById("strugaling-counter");

let allCard = document.getElementById("all-card");

const allFilterBtn = document.getElementById("all-filter-btn");
const thrivingBtn = document.getElementById("thriving-btn");
const strugglingBtn = document.getElementById("struggling-btn");

const filterSection = document.getElementById("filter-section");
const mainContainer = document.querySelector("main");

// =====================
// 4️⃣ Data Arrays
// =====================

let trivingList = [];
let struggling = [];

// =====================
// 2️⃣ Count Function
// =====================

function calculateCount() {
    total.innerText = allCard.children.length;
    therivilingCount.innerText = trivingList.length;
    strugalingCounter.innerText = struggling.length;
}

calculateCount();


// =====================
// 3️⃣ Toggle Style Function
// =====================

function tooglestyle(id) {

    allFilterBtn.classList.remove("bg-black","text-white");
    thrivingBtn.classList.remove("bg-black","text-white");
    strugglingBtn.classList.remove("bg-black","text-white");

    allFilterBtn.classList.add("bg-gray-300","text-black");
    thrivingBtn.classList.add("bg-gray-300","text-black");
    strugglingBtn.classList.add("bg-gray-300","text-black");

    const selected = document.getElementById(id);

    if (selected) {
        selected.classList.remove("bg-gray-300","text-black");
        selected.classList.add("bg-black","text-white");
    }

    if (id === "thriving-btn") {
        allCard.classList.add("hidden");
        filterSection.classList.remove("hidden");
    } 
    else if (id === "all-filter-btn") {
        allCard.classList.remove("hidden");
        filterSection.classList.add("hidden");
    }
}


// =====================
// 5️⃣ Click Event
// =====================

mainContainer.addEventListener("click", function(event){

    
    const parenttNote = event.target.closest(".card");
    if (!parenttNote) return;

    const plantName = parenttNote.querySelector(".plant-name")?.innerText;
    const latinName = parenttNote.querySelector(".latin-name")?.innerText;
    const light = parenttNote.querySelector(".light")?.innerText;
    const water = parenttNote.querySelector(".water")?.innerText;
    const status = parenttNote.querySelector(".status")?.innerText;
    const notes = parenttNote.querySelector(".notes")?.innerText;

    if (!plantName) return;

    const cardInfo = {
        plantName,
        latinName,
        light,
        water,
        status,
        notes
    };

    console.log(cardInfo);
    

    const plantExist = trivingList.find(
        item => item.plantName === cardInfo.plantName
    );

    if (!plantExist) {
        trivingList.push(cardInfo);
    }

    calculateCount();
    renderThriving();
});
// 6️⃣ Render Function
// =====================

function renderThriving(){

    filterSection.innerHTML = "";

    for (let trive of trivingList){

        let div = document.createElement("div");
        div.className = "card flex justify-between border p-8 mt-6 rounded-md";

        div.innerHTML = `
            <div class="space-y-6">
                <div>
                    <p class="plant-name text-4xl">${trive.plantName}</p>
                    <p class="latin-name">${trive.latinName}</p>
                </div>

                <div class="flex gap-5">
                    <p class="light bg-gray-200 px-5 py-2">${trive.light}</p>
                    <p class="water bg-gray-200 px-5 py-2">${trive.water}</p>
                </div>

                <p class="status">${trive.status}</p>
                <p class="notes">${trive.notes}</p>

                <div class="flex gap-x-5">
                    <button class="thrive-btn bg-green-200 px-4 py-2">Thrive</button>
                    <button class="struggling-btn bg-red-200 px-4 py-2">Struggle</button>
                </div>
            </div>

            <div>
                <button class="bg-red-200 text-red-500 px-6 py-2">Delete</button>
            </div>
        `;

        filterSection.appendChild(div);
    }
}