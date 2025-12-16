//the variables here 
var buttonColours=["red", "blue", "green", "yellow"];
var gamePattern=[];
var userClicked=[];
var level=0;
var start=false;
var win =false ;
//----------------------------------------------------------------

$(".btn").on("click",function(){
    var selectebtn=$(this).attr("id");
    userClicked.push(selectebtn);
    animatePress(selectebtn);
    playSound(selectebtn);
    checkAnswer(userClicked.length-1);
});

function nextSequence() {
  userClicked = [];
  var randomNumber = Math.floor(Math.random() * 4);
  var randomChosenColour = buttonColours[randomNumber];
  gamePattern.push(randomChosenColour);
  animatePress(randomChosenColour);
  playSound(randomChosenColour);
  level++;
  $(" #level-title").text("Your level is "+level)
}
 
function checkAnswer(currentLevel){
   if (gamePattern[currentLevel]===userClicked[currentLevel]){
     console.log("success");
     if( userClicked.length===gamePattern.length){
      setTimeout(function(){nextSequence();},1000);

     }
   }else{
    playSound("wrong");
    $("body").addClass("game-over");
    setTimeout(function(){$("body").removeClass("game-over")},200);
    $("h1").text("Game Over Press Any Key to Restart ");
    $(document).keypress(function (){
      start=true;
      gamePattern=[];
      level=0;
      nextSequence();
     
    });
     
    console.log("erreur");
   }



  }


    

    




function playSound(name){
 var audio = new Audio("sounds/" + name + ".mp3");
  audio.play();
}

function animatePress(name){
$("#" + name).fadeOut(100).fadeIn(100);
 $("."+name).addClass("pressed");
 setTimeout(function(){$("."+name).removeClass("pressed")},200);
}
 $(document).keypress(function(){
 if (!start){
 start=true;
 nextSequence();
 }});
 

    
 