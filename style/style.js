const loadLessons = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res => res.json())
    .then(datas => displayLessons(datas.data))
}

const removeActive = () => {
    const lessonbtn = document.querySelectorAll(".lesson-btn");
    console.log(lessonbtn);
    lessonbtn.forEach(btn=>btn.classList.remove("active"))
}

const loadCard = (id) => {
    fetch(`https://openapi.programming-hero.com/api/level/${id}`)
    .then(res => res.json())
    .then(data => {
        removeActive();
        const clickBtn = document.getElementById(`lesson-btn-${id}`);
        console.log(clickBtn);
        clickBtn.classList.add("active");
        displayCards(data.data); 
    })
}

const displayCards = (cards) => {
    console.log(cards)
    const cardContainer = document.getElementById("card-container");
    cardContainer.innerHTML = "";

    if(cards.length == 0){
        cardContainer.innerHTML = `
            <div class="text-center col-span-full">
                <img class="mx-auto" src="./assets/alert-error.png" alt="">
                <p class="bangla-font text-gray-800 text-base my-2">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h2 class="bangla-font font-bold text-4xl">নেক্সট Lesson এ যান</h2>
            </div>
        `
        return;
    }

    //   "id": 4,
    //   "level": 5,
    //   "word": "Diligent",
    //   "meaning": "পরিশ্রমী",
    //   "pronunciation": "ডিলিজেন্ট"

    cards.forEach(card => {
        const newCard = document.createElement("div");
        newCard.innerHTML = `
            
            <div class="bg-white text-center rounded-lg h-full">
                <h2 class="pt-7 font-bold text-2xl">${card.word ? card.word:"শব্দ পাওয়া যায় নি"}</h2>
                <p class="text-gray-700 text-lg font-medium my-5">Meaning /Pronounciation</p>
                <p class="bangla-font text-gray-800 font-semibold text-2xl">"${card.meaning ? card.meaning:"অর্থ পাওয়া যায় নি"}"/${card.pronunciation ? card.pronunciation:"Pronunciation পাওয়া যায় নি"}</p>

                <div class="flex items-center justify-between font-semibold text-3xl mt-4 p-4">
                    <button class="btn btn-xs text-xl bg-gray-200 p-4"><i class="fa-solid fa-circle-info"></i></button>
                    <button class="btn btn-xs text-xl bg-gray-200 p-4"><i class="fa-solid fa-volume-high"></i></button>
                </div>
            </div>
        `
        cardContainer.append(newCard)
    })
}

const displayLessons = (lessons) => {
    const lessonContainer = document.getElementById("lesson-container");
    lessonContainer.innerHTML = "";
    for (let lesson of lessons) {
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
            <button id="lesson-btn-${lesson.level_no}" onclick="loadCard(${lesson.level_no})" class="btn btn-primary bg-transparent hover:bg-purple-700 hover:text-white text-purple-700 shadow-none lesson-btn">
                <i class="fa-solid fa-book-open"></i>Lesson-${lesson.level_no}
            </button>
        `
    lessonContainer.append(btnDiv);    
    }
}
loadLessons();