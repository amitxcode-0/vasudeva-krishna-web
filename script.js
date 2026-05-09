const scroll = new LocomotiveScroll({
  el: document.querySelector('#main'),
  smooth: true
});

function firstpageAni() {
   var tl = gsap.timeline();

   tl.from("#nav", {
      y: -10,
      opacity: 0,
      duration: 2,
      ease: "expo.inOut"
   })

    .to(".bondingelem",{
     y:0,
     ease:"expo.inOut",
     duration:2,
     stagger:.1
   })

   .from("#herofooter", {
      y:-10,
      opacity:0,
      duration:1.5,
      delay:-.5,
      ease:"expo.inOut"
   })

}

function circlechaptakaro(){

  //define default scale value
  var xscale=1;
  var yscale=1;

  var xprev=0;
  var yprev=0;

  window.addEventListener("mousemove",function(dets){
     var xdiff=dets.clientX-xprev;
     var ydiff=dets.clientX-yprev;

     xprev=dets.clientX;
     yprev=dets.clientY;

     console.log(gsap.utils.clamp(.8,1.2,xdiff),gsap.utils.clamp(.8,1.2,ydiff));

  });
}

function circleMouseFollowers(){
window.addEventListener("mousemove",function(dets){
  document.querySelector("#minicircle").style.transform=`translate(${dets.clientX}px,${dets.clientY}px)`;
})
}

circleMouseFollowers();
firstpageAni();
circlechaptakaro();


document.querySelectorAll(".elem").forEach(function(elem){
  var rotate=0;
  var diffrot=0;

elem.addEventListener("mouseleave",function(dets){
  gsap.to(elem.querySelector("img"), {
      opacity: 0,
      ease: "power3.out",
      duration:0.5
    });
});

 elem.addEventListener("mousemove",function(dets){
   var diff=dets.clientY- elem.getBoundingClientRect().top;//distance deta hai top se..
   diffrot=dets.clientX-rotate;
   rotate=dets.clientX;
   
    //console.log(dets.clientX,dets.clientY)
   gsap.to(elem.querySelector("img"), {
      opacity: 1,
      ease: "power3.out",
      top:diff -100,
      left:dets.clientX -100,
      rotate:gsap.utils.clamp(-20,20,diffrot*0.2),
    });

  });
});