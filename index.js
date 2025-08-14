
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

$(".bestDesc").hide();

$(".card").hover(function(){ 
  $(this).find(".card-img-top").hide();
    $(this).find(".bestDesc").show();
}, function(){
  $(this).find(".card-img-top").show();
  $(this).find(".bestDesc").hide();
});