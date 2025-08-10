var main = document.querySelector("body");
var b = document.querySelector("#cursore");
main.addEventListener("mousemove",function(something){
    b.style.left = something.clientX + "px";                                                        //! very-very important
    b.style.top = something.y + "px";
})