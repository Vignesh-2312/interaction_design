window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script5 = function()
{
  window.addEventListener("message", function(event) {
  if (event.data === "hideInstructions") {
    GetPlayer().SetVar("HideInstructions", true);
  }
});

}

window.Script6 = function()
{
  window.addEventListener("message", function(event) {
  if (event.data === "goToNextSlide") {
    if (typeof GetPlayer === "function") {
      GetPlayer().SetVar("goNext", true);
    }
  }
});

}

};
