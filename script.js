// ================================
// Part | بارت | script.js
// ================================

// رسالة ترحيب
window.addEventListener("load", () => {
    console.log("مرحبًا بك في PartBart 🚀");
});

// تأثير ظهور العناصر عند النزول
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

}, {
    threshold:0.2
});

document.querySelectorAll(".card").forEach(card=>{
    observer.observe(card);
});


// التنقل السلس
document.querySelectorAll("nav a").forEach(link=>{

    link.addEventListener("click",function(e){

        const target=this.getAttribute("href");

        if(target.startsWith("#")){

            e.preventDefault();

            document.querySelector(target).scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


// عداد الإحصائيات

const counters=document.querySelectorAll(".stats h1");

let started=false;

window.addEventListener("scroll",()=>{

    const section=document.querySelector(".stats");

    if(!section) return;

    if(window.scrollY>section.offsetTop-500 && !started){

        counters.forEach(counter=>{

            const target=parseInt(counter.innerText);

            let count=0;

            const speed=Math.max(1, Math.floor(target/80));

            const update=()=>{

                if(count<target){

                    count+=speed;

                    if(count>target) count=target;

                    counter.innerText=count+"+";

                    requestAnimationFrame(update);

                }

            }

            update();

        });

        started=true;

    }

});


// زر إنشاء الحساب

const registerBtn=document.querySelector(".start-btn");

if(registerBtn){

registerBtn.addEventListener("mouseover",()=>{

registerBtn.style.transform="scale(1.08)";

});

registerBtn.addEventListener("mouseout",()=>{

registerBtn.style.transform="scale(1)";

});

}


// رسالة عند الضغط على إنشاء الحساب

const register=document.querySelector(".register");

if(register){

register.addEventListener("click",(e)=>{

console.log("فتح صفحة إنشاء الحساب");

});

}

const login=document.querySelector(".login");

if(login){

login.addEventListener("click",(e)=>{

console.log("فتح صفحة تسجيل الدخول");

});

}