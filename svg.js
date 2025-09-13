var initialPath="M 10 100 Q  500 100 990 100"

var finalpath='M 10 100 Q  500 100 990 100'
 var string = document.querySelector("#string")

 string.addEventListener("mousemove", function(dets){
    
    gsap.to("svg path",{
        attr:{d:`M 10 100 Q ${dets.x} ${dets.y} 990 100`},
        duration:0.3,
        ease:"power3.out"
   
    })
 })
 string.addEventListener("mouseleave",function(){
    
    gsap.to("svg path",{
        attr:{d:path},
        duration:0.3,
        ease:"power3.out"

    })

 }) 
 string.addEventListener("mouseleave", function(){
     gsap.to("svg path",{
        attr:{d:finalpath},
        duration:0.5,
       
        ease:"elastic.out(1,0.2)"
     })

    })
