let difficulty = 'medium';
let numRows, numCols, numPairs, cardSize;
const diffBtns = document.querySelectorAll('.diff-btn');

function updateDifficultyButtons() {
    diffBtns.forEach(btn => {
        if (btn.dataset.diff === difficulty) {
            btn.style.backgroundColor = 'rgb(254, 180, 1)';
            btn.style.color = 'rgb(0,20,71)';
        } else {
            btn.style.backgroundColor = 'rgb(0,20,71)';
            btn.style.color = 'rgb(254, 180, 1)';
        }
    });
}

diffBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        difficulty = btn.dataset.diff;
        setDifficulty();
        updateDifficultyButtons();
    });
});

function setDifficulty() {
    if (difficulty === 'easy') {
        numRows = 4;
        numCols = 4;
        cardSize = 10;
    } else if (difficulty === 'medium') {
        numRows = 4;
        numCols = 6;
        cardSize = 8;
    } else if (difficulty === 'hard') {
        numRows = 4;
        numCols = 8;
        cardSize = 6;
    }
    numPairs = (numRows * numCols) / 2;
}

setDifficulty();
updateDifficultyButtons();

const successSound = new Audio("../audio/success.mp3")
const turnCard = new Audio("../audio/card.mp3")
const winGame = new Audio("../audio/win.mp3")
const bgMusic = new Audio("../audio/bg.mp3")
bgMusic.loop = true;
bgMusic.volume = 0.3;
let sumOfSuccess = 0
let numOfChecks = 0
const animation = document.querySelector(".animation")
const num = document.querySelector(".num")
const timeEl = document.querySelector(".time")
const hintBtn = document.querySelector(".hint")
hintBtn.disabled = true
const loby = document.querySelector(".loby")
const newPlay = document.querySelector('.newPlay')
let pictures = []
let flags = []
let counter = 0
let tmp = -1
let hintsLeft = 3
let startTime, timerInterval, elapsedTime = 0
let arr = JSON.parse(localStorage.getItem("arr_users") || '[]');
let obj = JSON.parse(localStorage.getItem("current_user") || 'null');

if (!obj) {
    obj = { mail: 'guest', record: 0 };
}

loby.addEventListener("click",()=>{
    bgMusic.pause();
    window.location.replace('../html/loby.html')
})

hintBtn.addEventListener('click', () => {
    if (hintsLeft > 0 && counter === 0) {
        hintsLeft--;
        hintBtn.textContent = `Hint (${hintsLeft} left)`;
        // find a pair
        let available = [];
        for (let i = 0; i < pictures.length; i++) {
            if (flags[i]) available.push(i);
        }
        let pairNum = -1;
        for (let p = 1; p <= numPairs; p++) {
            let count = pictures.filter((q, j) => flags[j] && q === p).length;
            if (count >= 2) {
                pairNum = p;
                break;
            }
        }
        if (pairNum !== -1) {
            let indices = pictures.map((p, i) => flags[i] && p === pairNum ? i : -1).filter(i => i !== -1);
            let idx1 = indices[0], idx2 = indices[1];
            const cards = document.querySelectorAll('.card');
            cards[idx1].style.backgroundImage = getImage(pairNum);
            cards[idx2].style.backgroundImage = getImage(pairNum);
            setTimeout(() => {
                cards[idx1].style.backgroundImage = 'url("../img/logo.png")';
                cards[idx2].style.backgroundImage = 'url("../img/logo.png")';
            }, 2000);
        }
    }
});

function getImage(num) {
    switch(num) {
        case 1: return 'url("../img/a.jfif")';
        case 2: return 'url("../img/b.jfif")';
        case 3: return 'url("../img/c.jfif")';
        case 4: return 'url("../img/d.jfif")';
        case 5: return 'url("../img/e.jfif")';
        case 6: return 'url("../img/f.jfif")';
        case 7: return 'url("../img/g.jfif")';
        case 8: return 'url("../img/h.jfif")';
        case 9: return 'url("../img/i.jfif")';
        case 10: return 'url("../img/j.jfif")';
        case 11: return 'url("../img/k.jfif")';
        case 12: return 'url("../img/l.jfif")';
    }
}

function updateTimer() {
    elapsedTime = Math.floor((Date.now() - startTime) / 1000);
    timeEl.textContent = elapsedTime;
}

newPlay.addEventListener("click",()=>{
    bgMusic.play();
    numOfChecks = 0
    sumOfSuccess = 0
    counter = 0
    tmp = -1
    elapsedTime = 0
    hintsLeft = 3
    num.textContent = numOfChecks
    timeEl.textContent = elapsedTime
    hintBtn.textContent = `Hint (${hintsLeft} left)`
    animation.style.display = "none"
    if (timerInterval) clearInterval(timerInterval);
    startTime = null;
    const main = document.querySelector('.main');
    const animationEl = document.querySelector('.animation');
    main.innerHTML = '';
    main.appendChild(animationEl);
    // switch to grid layout so columns are fixed and cards align
    main.style.display = 'grid';
    main.style.gridTemplateColumns = `repeat(${numCols}, ${cardSize}vw)`;
    main.style.gridAutoRows = `${cardSize}vw`;
    main.style.gap = '1vh';
    main.style.justifyContent = 'center';
    // generate cards
    for (let i = 0; i < numRows * numCols; i++) {
        const card = document.createElement('div');
        card.classList.add('card');
        card.style.width = `${cardSize}vw`;
        card.style.height = `${cardSize}vw`;
        card.style.backgroundImage = 'url("../img/logo.png")';
        card.style.backgroundSize = 'cover';
        card.style.backgroundPosition = 'center';
        card.style.borderRadius = '0.8vh';
        card.style.boxShadow = '0 4px 8px rgba(0,0,0,0.5)';
        card.style.cursor = 'pointer';
        card.style.margin = '0';
        main.appendChild(card);
    }
    pictures = []
    let help = []
    for (let i = 1; i <= numPairs; i++) {
        help.push(i)
        help.push(i)
    }
    while (help.length > 0) {
        let x = Math.floor(Math.random() * (help.length))
        pictures.push(help[x])
        help.splice(x,1)
    }
    flags = new Array(numRows * numCols).fill(true);
    // enable hint now that cards exist and hide difficulty pane
    hintBtn.disabled = false;
    document.querySelector('.difficulty').style.display = 'none';
    // add event listeners
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, i) => {
        card.addEventListener('click', () => {
            if (!startTime) {
                startTime = Date.now();
                timerInterval = setInterval(updateTimer, 1000);
            }
            if(tmp!=i && flags[i])
            {
                flags[i] = false
                turnCard.play()
                counter+=1
                card.style.backgroundImage = getImage(pictures[i])
                if(counter==2)
                    {
                        numOfChecks+=1
                        num.textContent = numOfChecks
                        setTimeout(()=>{
                            if(pictures[tmp]===pictures[i])
                                {
                                    sumOfSuccess+=1
                                    successSound.play()
                                    if(sumOfSuccess===numPairs)
                                        {
                                            winGame.play()
                                            animation.style.display = "block"
                                            obj["record"] = numOfChecks
                                            localStorage.setItem("current_user",JSON.stringify(obj))
                                            for(let i=0;i<arr.length;i++)
                                                {
                                                  if(obj.mail === arr[i]["mail"])
                                                  {
                                                    if(arr[i]["record"] == 0 || numOfChecks < arr[i]["record"])
                                                        arr[i]["record"] = numOfChecks
                                                  }
                                                } 
                                            localStorage.setItem("arr_users",JSON.stringify(arr))    
                                        }
                                    card.style.backgroundImage = 'url("../img/black.png")'
                                    cards[tmp].style.backgroundImage = 'url("../img/black.png")'
                                }
                            else{
                                    flags[i] = true
                                    flags[tmp] = true
                                    card.style.backgroundImage = 'url("../img/logo.png")'
                                    cards[tmp].style.backgroundImage = 'url("../img/logo.png")'
                            } 
                        },300)   
                        counter = 0
                    }
                else
                    tmp = i 
                    
            }
        });
    });
});
