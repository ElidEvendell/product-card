let chosenColor = 'green'; // default
const currentChoice = document.getElementById(chosenColor);
        currentChoice.style.height = '30px';
        currentChoice.style.width = '30px';

let earnedMoney = 0;
let cnt = 0;
const basketBtn = document.querySelector('.basketBtn');
const cntSpan = document.querySelector("#cnt")
cntSpan.textContent = cnt
const laptopSpan = document.querySelector("#laptop")
laptopSpan.textContent = 'ов';
const informSMS = document.querySelector(".informSMS")
const productTitle = document.querySelector('.product-title');
const productPrice = document.querySelector('.product-price');

document.querySelectorAll(".choiceBtn").forEach(el => {
    el.addEventListener('click', () => {
        const lastChoice = document.getElementById(chosenColor);
        lastChoice.style.height = '20px';
        lastChoice.style.width = '20px';
        chosenColor = el.id;
        const currentChoice = document.getElementById(chosenColor);
        currentChoice.style.height = '30px';
        currentChoice.style.width = '30px';
    })
})

timeOutInd = setTimeout(() => {}, 0)

basketBtn.addEventListener('click', () => {
    clearTimeout(timeOutInd)
    console.clear()
    console.log(`User've chosen ${chosenColor} ${productTitle.textContent}`)
    earnedMoney += parseInt(productPrice.textContent.slice(0, productPrice.textContent.length-2));
    cnt++;
    console.log(`We will earn ${earnedMoney} if user buy ${cnt > 1 ? 'these' : 'this'} ${cnt} laptop${cnt > 1 ? 's' : ''}`)
    informSMS.classList.add('show');
    basketBtn.textContent = 'Добавлено!';
    cntSpan.textContent = cnt;
    laptopSpan.textContent = (cnt >= 5 || cnt == 0 ? 'ов' : (cnt > 1) ? 'a' : '');
    basketBtn.disabled = true;
    timeOutInd = setTimeout(() => {
        basketBtn.textContent = 'В корзину';
        informSMS.classList.remove('show');
        basketBtn.disabled = false;
    },3000);
})