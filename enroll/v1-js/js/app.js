import { courses } from "./data.js";
import { isOverlap, byStart } from "./time.js";


const courseBody = document.querySelector("#course-body");
const cartList = document.querySelector("#cart-list");
const cartTotal = document.querySelector("#cart-total");
const message = document.querySelector("#message");
const countdown = document.querySelector("#countdown");
const failMode = document.querySelector("#fail-mode");



// data.js의 courses를 쓴다 (index.html에서 data.js를 먼저 불렀다)
const SAVE_KEY = "enrollCart";


// 개설 과목: 서버(courses.json)에서 받아 온다. 처음에는 빈 배열
//let courses = [];


// 상태코드
const state = {
    cart: JSON.parse(localStorage.getItem(SAVE_KEY) ?? "[]"),
    query: "",  
};

const save = () => localStorage.setItem(SAVE_KEY,JSON.stringify(state.cart));

function saveToServer(cart) {
  const p = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (failMode.checked) {
        reject(new Error("서버에 저장하지 못했습니다"));
        return;
      }
      resolve(cart);
    }, 1000);
  });
  return p;
}

function renderCourses() {
    courseBody.innerHTML = courses
    .map((c) => {
        const inCart = state.cart.includes(c.code);
        const full = c.enrolled >= c.capacity;
        const label = inCart ? "담음" : full? "마감" : "담기" ;
      //  const clash = !inCart && clashWith(c);
      //  const tag = clash ? `<span class="clash">겹침</span>` : "";

        return `<tr>
            <td>${c.title}</td>
            <td class="num" style="text-align: right;">${c.credit}</td>
            <td>${c.day} ${c.start}-${c.end}</td>
            <td class="num" style="text-align: right;">${c.enrolled}/${c.capacity}</td>
            <td><button data-code="${c.code}"${inCart || full ? "disabled" : ""}>${label}</button></td>
        </tr>`;
    })
    .join("");
    const shown = courses.filter((c)=>c.title.includes(state.query));
    if (shown.length === 0) {
        courseBody.innerHTML = notice
    }
}

function renderCart() {
    const picked = pickedCourses();
    cartList.innerHTML = picked.length
       ? picked.map((c) => `<li>${c.title} (${c.credit}학점) <button data-code="${c.code}">빼기</button></li>`)
                .join("")
                        :`<li class="empty">담은 과목이 없습니다</li>`
                    
    const total = picked.reduce((sum, c) => sum + c.credit, 0);
    cartTotal.textContent = `${picked.length}과목 · ${total}학점`
}

function render() {
    renderCourses();
    renderCart();
}

courseBody.addEventListener("click", (e) =>{
    const code = e.target.dataset.code;
    if (!code) return;

    if (state.cart.includes(code)) return;

    const course = courses.find((c) => c.code === code);
    const isFull = course.enrolled >= course.capacity;


    const clashWith = (course) =>
        pickedCourses()
    .filter((c) => c.code !== course.code)
    .find((c) => isOverlap(c,course));


    if (isFull) {
    showMessage("정원이 가득 찼습니다: " + course.title, "error");
    return;
    }
    state.cart = [...state.cart, code];

    if (sumCredits(pickedCourses()) + course.credit > MAX_CREDIT) {
        showMessage("18학점 초과입니다.", "error");
        return;
    }

    const clash = clashWith(course);
    if (clash) {
        showMessage(`시간이 겹칩니다: ${clash.title}`, "error");
        return;
    }

    render();

    showMessage("담았습니다: " + course.title, "ok")
})

cartList.addEventListener("click", (e) =>{
    const code = e.target.dataset.code;
    if (!code) return;

    state.cart = state.cart.filter((x) => x !== code);
    render();
})


let messageId;
function showMessage (text, kind) {
    message.textContent = text;
    message.classList.remove("ok","error");
    message.classList.add(kind);
    clearTimeout(messageId);
    messageId = setTimeout(() => {
         message.textContent = "";
    },2000);
}

const MAX_CREDIT = 18;
const pickedCourses =()=> courses.filter((c) => {return state.cart.includes(c.code);
});
const sumCredits = (list) => list.reduce((sum,c) => sum + c.credit,0);
const isFull = (c) => c.enrolled >= c.capacity; 

render();

let left = 3;
countdown.textContent = `신청 시작까지 ${left}초`;

const countdownId = setInterval(()=> {
    left = left - 1;
    if (left > 0) {
        countdown.textContent = `신청 시작까지 ${left}초`;
        return;
    }
    clearInterval(countdownId);
    countdown.textContent = "신청이 시작되었습니다";
})

//state.cart = [...state.cart, code];
save();
render();