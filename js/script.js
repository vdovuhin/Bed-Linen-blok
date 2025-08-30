// Строгий режим
"use strict"

// Події
// Синтаксис події
// elem/document.addEventListener("ім'я події", func, options)
// elem/document.addEventListener("ім'я події", ()=>{ code }, options)

//const button = document.querySelector('.button')
/*
button.addEventListener("click", () => {
	// code
	button.innerHTML === `hello!` ? button.innerHTML = 'Bye!' : button.innerHTML = `hello!`
	//alert("Click!")
	// button.style.backgroundColor = "yellow"
	// button.style.color = "black"
})
*/
// Натискання
//button.addEventListener("click", changeText)
// Наведення миші
//button.addEventListener("mouseenter", changeText)
// Втрата наведення миші
//button.addEventListener("mouseleave", changeText)
// Рух миші
// button.addEventListener("mousemove", changeText)
/*
function changeText() {
	button.innerHTML === `hello!` ? button.innerHTML = `Bye!` : button.innerHTML = `hello!`
}*/

// ....code...
// changeText()


/*
const buttons = document.querySelectorAll('.button')

buttons.forEach(button => {
	button.addEventListener("click", () => {
		button.innerHTML === `hello!` ? button.innerHTML = 'Bye!' : button.innerHTML = `hello!`
	})
})


const page = document.querySelector('.page__container')
page.insertAdjacentHTML("beforeend", `<button type="button" class="button">hello!</button>`)
*/


// Делегування події
//document.addEventListener("click", documentAction)
//document.addEventListener("mousemove", documentAction)


function documentAction(e) {
	//console.log(e)
	//console.log(e.type)
	//console.log(e.target)

	/*
	if (e.type === "click") {
		// ...
	} else if (e.type === "mouseenter") {
		// ...
	}
	*/

	/*
	const tag = e.target.tagName;
	if (tag === "BUTTON") {
		alert('BUTTON')
	}
	*/

	// Два кроки
	// Крок №1 отримання об'єкту взаєдії
	//const elementTarget = e.target
	// Крок №2 перевірка - чи є об'єкт взаєдії
	// тим який нам потрібен
	/*
	if (elementTarget.closest('.button')) {
		const currentElement = elementTarget.closest('.button')
		changeText(currentElement)
		const tag = currentElement.tagName
		if (tag === "A") {
			// Відміна дії за замовченням HTML тегу
			e.preventDefault()
		}
	}
	*/
	/*
	if (elementTarget.closest('.block') && e.type === "mousemove") {
		const currentElement = elementTarget.closest('.block')
		console.log(e.clientX - currentElement.offsetLeft)
		console.log(e.clientY - currentElement.offsetTop)
	}
	*/


	// Відміна дії за замовченням HTML тегу
	//e.preventDefault()

}
/*
function changeText(element) {
	element.innerHTML === `hello!` ? element.innerHTML = `Bye!` : element.innerHTML = `hello!`
}
*/

/*
const page = document.querySelector('.page__container')
page.insertAdjacentHTML("beforeend", `<button type="button" class="button">hello!</button>`)
page.insertAdjacentHTML("beforeend", `<button type="button" class="button">hello!</button>`)
*/

// Тип події
//console.log(e.type);
// Об'єкт на якому відбулась подія
//console.log(e.target);
// Положення курсора по осі X відносно вікна
//console.log(e.clientX)
// Положення курсора по осі Y відносно вікна
//console.log(e.clientY)
// Положення курсора по осі X відносно документу
//console.log(e.pageX)
// Положення курсора по осі Y відносно документу
//console.log(e.pageY)


// Основні події миші
/*
click, mouseenter, mouseleave, mousemove
*/

// mouseenter - наведення миші
// mouseleave - переведення миші
// mousemove - рух миші


// Scroll
// window.addEventListener("scroll", func)
/*
const block = document.querySelector('.block')
window.addEventListener("scroll", windowScroll)

function windowScroll(e) {
	if (block.getBoundingClientRect().top - window.innerHeight <= 0) {
		console.log('Видно!')
	}

	console.log(window.scrollY)
}
*/

//Intersection Observer API
//https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API

/*
const options = {
	root: null,
	rootMargin: "0px 0px 0px 0px",
	// Відсоток від розміру об'єкту.
	// При появі якого спрацьовує подія
	// Де 0 це будь яка поява
	// 1 це повна поява об'кта в в'юпорті
	threshold: 0.3,
}
const callback = (entries, observer) => {
	entries.forEach(entry => {
		const currentElement = entry.target
		if (entry.isIntersecting) {
			currentElement.classList.add('animate')
			//console.log('я тебе бачу')
		} else {
			currentElement.classList.remove('animate')
			//console.log('я тебе не бачу')
		}
	})
}
const observer = new IntersectionObserver(callback, options)

// якщо один об'єкт
//const target = document.querySelector(".block")
//observer.observe(target)

const animElements = document.querySelectorAll('[class*="--anim"]')
animElements.forEach(animElement => {
	observer.observe(animElement)
})
*/

// Завантаження
/*
браузер повністю завантажив HTML,
було побудовано DOM-дерево, але зовнішні ресурси,
такі як картинки <img> і стилі,
можуть бути ще не завантажені.
*/
/*
window.addEventListener("DOMContentLoaded ", domLoaded)

function domLoaded(e) {

}
*/

/*
браузер завантажив HTML і зовнішні ресурси
(картини, стилі і т.д.).
*/
/*
window.addEventListener("load", pageLoaded)
function pageLoaded(e) {
	// ALL CODE
	document.documentElement.classList.add('loaded')
}
*/
// Таймер

function someFunc() {
	console.log('go go go')
}
// Затримка виконання коду
/*
setTimeout(() => {
	someFunc()
}, 1000)
*/


// Інтервал
// setInterval()

// Зупинка інтервалу
//clearInterval(timer)
/*
let i = 1
let timer = setInterval(() => {
	console.log(i)
	i === 5 ? clearInterval(timer) : null
	++i
}, 1000)
*/


// AJAX
/*
async function getData() {
	const response = await fetch("data/info.json", {})
	if (response.ok) {
		const result = await response.json()
		initData(result)
	} else {
		alert('помилка')
	}
}
getData()

function initData(data) {
	const page = document.querySelector('.page')
	data.users.forEach(item => {
		page.insertAdjacentHTML("beforeend", `<p>${item.id}, ${item.name} </p>`)

	});
}
*/

// https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m

/*
async function getMeteoData() {
	const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m&forecast_days=1", {})
	if (response.ok) {
		const result = await response.json()
		initData(result)
	} else {
		alert('помилка')
	}
}
getMeteoData()

function initData(data) {
	console.log(data)
	data.hourly.temperature_2m.forEach(temp => {
		console.log(temp)
	});
}
*/