function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5lYtnITPbPL":
        Script1();
        break;
      case "6DXOxEDOAlN":
        Script2();
        break;
      case "5zLAPsTKWvE":
        Script3();
        break;
      case "5cLeHIcJPDK":
        Script4();
        break;
      case "6k1c622xqQR":
        Script5();
        break;
      case "5iIJfnnam5y":
        Script6();
        break;
  }
}

window.InitExecuteScripts = function()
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
window.Script1 = function()
{
  const target = object('6grNo2kAclM');
const duration = 250;
const easing = 'ease-out';
const id = '6SjW9Sj10CG';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function()
{
  const target = object('6grNo2kAclM');
const duration = 250;
const easing = 'ease-out';
const id = '6SjW9Sj10CG_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function()
{
  const target = object('6PveuALGJU0');
const duration = 250;
const easing = 'ease-out';
const id = '6GuaLejyszV';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script4 = function()
{
  const target = object('6PveuALGJU0');
const duration = 250;
const easing = 'ease-out';
const id = '6GuaLejyszV_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
