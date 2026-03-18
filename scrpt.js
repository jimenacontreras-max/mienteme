gsap.registerPlugin(ScrollTrigger);

//variable de seccion
//variable de mascara

let section=document.getElementById("poem-section");
let masks = document.querySelectorAll(".poem-mask");

let timeline; //variable vacia por ahora

timeline =gsap.timeline({
    scrollTrigger: {
        trigger: section,
        start:"top top",
        end: "+=2500", //una vez que termina de sumar a 2500 se acaba el trigger
        scrub: 1,
        pin:true,
        markers:true,
    }
});

timeline.to(masks,{
    xPercent:102,
    stagger: 0.6,
    ease: "none",
});