var myCard = document.querySelector('.card');
myCard.addEventListener('click', function(){
    myCard.classList.toggle('is-flipped');
});


var copybtn = document.getElementById("btn");
var emailTarget = document.getElementById("user-email");

copybtn.addEventListener('click', function(event){
    event.stopPropagation();
    var textTocopy = emailTarget.innerText;
    navigator.clipboard.writeText(textTocopy);
    copybtn.innerText = "Copied!";
    setTimeout(function(){
        copybtn.innerText = "Copy to Clipboard";
    },2000);
});