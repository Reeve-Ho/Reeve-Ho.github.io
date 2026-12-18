gdjs.gameCode = {};
gdjs.gameCode.localVariables = [];
gdjs.gameCode.idToCallbackMap = new Map();
gdjs.gameCode.GDGuyObjects1= [];
gdjs.gameCode.GDGuyObjects2= [];
gdjs.gameCode.GDplatformObjects1= [];
gdjs.gameCode.GDplatformObjects2= [];
gdjs.gameCode.GDNew3DBoxObjects1= [];
gdjs.gameCode.GDNew3DBoxObjects2= [];
gdjs.gameCode.GDNewSpriteObjects1= [];
gdjs.gameCode.GDNewSpriteObjects2= [];
gdjs.gameCode.GDScore_9595barObjects1= [];
gdjs.gameCode.GDScore_9595barObjects2= [];
gdjs.gameCode.GDNewTextObjects1= [];
gdjs.gameCode.GDNewTextObjects2= [];
gdjs.gameCode.GDNewSprite2Objects1= [];
gdjs.gameCode.GDNewSprite2Objects2= [];
gdjs.gameCode.GDhardObjects1= [];
gdjs.gameCode.GDhardObjects2= [];
gdjs.gameCode.GDeasyObjects1= [];
gdjs.gameCode.GDeasyObjects2= [];
gdjs.gameCode.GDmediumObjects1= [];
gdjs.gameCode.GDmediumObjects2= [];
gdjs.gameCode.GDcontrolsObjects1= [];
gdjs.gameCode.GDcontrolsObjects2= [];
gdjs.gameCode.GDOperatorPlusBitmapTextObjects1= [];
gdjs.gameCode.GDOperatorPlusBitmapTextObjects2= [];


gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDplatformObjects1Objects = Hashtable.newFrom({"platform": gdjs.gameCode.GDplatformObjects1});
gdjs.gameCode.asyncCallback11401260 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.gameCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "game", false);
}
gdjs.gameCode.localVariables.length = 0;
}
gdjs.gameCode.idToCallbackMap.set(11401260, gdjs.gameCode.asyncCallback11401260);
gdjs.gameCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.gameCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.gameCode.asyncCallback11401260(runtimeScene, asyncObjectsList)), 11401260, asyncObjectsList);
}
}

}


};gdjs.gameCode.mapOfEmptyGDNewSpriteObjects = Hashtable.newFrom({"NewSprite": []});
gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.gameCode.GDNewSpriteObjects1});
gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDGuyObjects1Objects = Hashtable.newFrom({"Guy": gdjs.gameCode.GDGuyObjects1});
gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.gameCode.GDNewSpriteObjects1});
gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDeasyObjects1Objects = Hashtable.newFrom({"easy": gdjs.gameCode.GDeasyObjects1});
gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDmediumObjects1Objects = Hashtable.newFrom({"medium": gdjs.gameCode.GDmediumObjects1});
gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDhardObjects1Objects = Hashtable.newFrom({"hard": gdjs.gameCode.GDhardObjects1});
gdjs.gameCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9534828);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("OperatorPlusBitmapText"), gdjs.gameCode.GDOperatorPlusBitmapTextObjects1);
{for(var i = 0, len = gdjs.gameCode.GDOperatorPlusBitmapTextObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDOperatorPlusBitmapTextObjects1[i].hide();
}
}
}

}


};gdjs.gameCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(17608996);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("OperatorPlusBitmapText"), gdjs.gameCode.GDOperatorPlusBitmapTextObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "spawn");
}
{for(var i = 0, len = gdjs.gameCode.GDOperatorPlusBitmapTextObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDOperatorPlusBitmapTextObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "spawn") >= runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber();
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.gameCode.GDplatformObjects1.length = 0;

{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "spawn");
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDplatformObjects1Objects, gdjs.randomInRange(0, 128), gdjs.evtTools.camera.getCameraBorderTop(runtimeScene, "", 0) - 6, "");
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("platform"), gdjs.gameCode.GDplatformObjects1);
{for(var i = 0, len = gdjs.gameCode.GDplatformObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDplatformObjects1[i].setY(gdjs.gameCode.GDplatformObjects1[i].getY() + (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Guy"), gdjs.gameCode.GDGuyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.gameCode.GDGuyObjects1.length;i<l;++i) {
    if ( gdjs.gameCode.GDGuyObjects1[i].getY() >= 124 ) {
        isConditionTrue_0 = true;
        gdjs.gameCode.GDGuyObjects1[k] = gdjs.gameCode.GDGuyObjects1[i];
        ++k;
    }
}
gdjs.gameCode.GDGuyObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(12974892);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.gameCode.GDGuyObjects1 */
{gdjs.evtTools.sound.playSound(runtimeScene, "New sound effect2", false, 100, 1);
}
{for(var i = 0, len = gdjs.gameCode.GDGuyObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDGuyObjects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.gameCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("OperatorPlusBitmapText"), gdjs.gameCode.GDOperatorPlusBitmapTextObjects1);
{for(var i = 0, len = gdjs.gameCode.GDOperatorPlusBitmapTextObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDOperatorPlusBitmapTextObjects1[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(3).getAsString());
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.gameCode.GDNewSpriteObjects1);
{for(var i = 0, len = gdjs.gameCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDNewSpriteObjects1[i].setZOrder(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("platform"), gdjs.gameCode.GDplatformObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.gameCode.GDplatformObjects1.length;i<l;++i) {
    if ( gdjs.gameCode.GDplatformObjects1[i].getY() >= 128 ) {
        isConditionTrue_0 = true;
        gdjs.gameCode.GDplatformObjects1[k] = gdjs.gameCode.GDplatformObjects1[i];
        ++k;
    }
}
gdjs.gameCode.GDplatformObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.gameCode.GDplatformObjects1 */
{for(var i = 0, len = gdjs.gameCode.GDplatformObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDplatformObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.getSceneInstancesCount(runtimeScene, gdjs.gameCode.mapOfEmptyGDNewSpriteObjects) == 0;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.gameCode.GDNewSpriteObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDNewSpriteObjects1Objects, gdjs.randomInRange(0, 160), gdjs.randomInRange(0, 44), "");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Guy"), gdjs.gameCode.GDGuyObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.gameCode.GDNewSpriteObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDGuyObjects1Objects, gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDNewSpriteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.gameCode.GDNewSpriteObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Score_bar"), gdjs.gameCode.GDScore_9595barObjects1);
{for(var i = 0, len = gdjs.gameCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDNewSpriteObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.gameCode.GDScore_9595barObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDScore_9595barObjects1[i].SetValue(gdjs.gameCode.GDScore_9595barObjects1[i].Value(null) + (1), null);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "New sound effect", false, 100, gdjs.randomFloatInRange(0.9, 1.1));
}
{runtimeScene.getScene().getVariables().getFromIndex(3).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("easy"), gdjs.gameCode.GDeasyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDeasyObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.gameCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("controls"), gdjs.gameCode.GDcontrolsObjects1);
/* Reuse gdjs.gameCode.GDeasyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("hard"), gdjs.gameCode.GDhardObjects1);
gdjs.copyArray(runtimeScene.getObjects("medium"), gdjs.gameCode.GDmediumObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1 / 3);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(true);
}
{for(var i = 0, len = gdjs.gameCode.GDmediumObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDmediumObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.gameCode.GDeasyObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDeasyObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.gameCode.GDhardObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDhardObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.gameCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.gameCode.GDNewSprite2Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.gameCode.GDcontrolsObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDcontrolsObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("medium"), gdjs.gameCode.GDmediumObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDmediumObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.gameCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("controls"), gdjs.gameCode.GDcontrolsObjects1);
gdjs.copyArray(runtimeScene.getObjects("easy"), gdjs.gameCode.GDeasyObjects1);
gdjs.copyArray(runtimeScene.getObjects("hard"), gdjs.gameCode.GDhardObjects1);
/* Reuse gdjs.gameCode.GDmediumObjects1 */
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1 / 2);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(true);
}
{for(var i = 0, len = gdjs.gameCode.GDmediumObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDmediumObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.gameCode.GDeasyObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDeasyObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.gameCode.GDhardObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDhardObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.gameCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.gameCode.GDNewSprite2Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.gameCode.GDcontrolsObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDcontrolsObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("hard"), gdjs.gameCode.GDhardObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDhardObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.gameCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("controls"), gdjs.gameCode.GDcontrolsObjects1);
gdjs.copyArray(runtimeScene.getObjects("easy"), gdjs.gameCode.GDeasyObjects1);
/* Reuse gdjs.gameCode.GDhardObjects1 */
gdjs.copyArray(runtimeScene.getObjects("medium"), gdjs.gameCode.GDmediumObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0.5);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(true);
}
{for(var i = 0, len = gdjs.gameCode.GDmediumObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDmediumObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.gameCode.GDeasyObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDeasyObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.gameCode.GDhardObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDhardObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.gameCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.gameCode.GDNewSprite2Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.gameCode.GDcontrolsObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDcontrolsObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Guy"), gdjs.gameCode.GDGuyObjects1);
{for(var i = 0, len = gdjs.gameCode.GDGuyObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDGuyObjects1[i].activateBehavior("PlatformerObject", false);
}
}

{ //Subevents
gdjs.gameCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Guy"), gdjs.gameCode.GDGuyObjects1);
{for(var i = 0, len = gdjs.gameCode.GDGuyObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDGuyObjects1[i].activateBehavior("PlatformerObject", true);
}
}
}

}


};

gdjs.gameCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.gameCode.GDGuyObjects1.length = 0;
gdjs.gameCode.GDGuyObjects2.length = 0;
gdjs.gameCode.GDplatformObjects1.length = 0;
gdjs.gameCode.GDplatformObjects2.length = 0;
gdjs.gameCode.GDNew3DBoxObjects1.length = 0;
gdjs.gameCode.GDNew3DBoxObjects2.length = 0;
gdjs.gameCode.GDNewSpriteObjects1.length = 0;
gdjs.gameCode.GDNewSpriteObjects2.length = 0;
gdjs.gameCode.GDScore_9595barObjects1.length = 0;
gdjs.gameCode.GDScore_9595barObjects2.length = 0;
gdjs.gameCode.GDNewTextObjects1.length = 0;
gdjs.gameCode.GDNewTextObjects2.length = 0;
gdjs.gameCode.GDNewSprite2Objects1.length = 0;
gdjs.gameCode.GDNewSprite2Objects2.length = 0;
gdjs.gameCode.GDhardObjects1.length = 0;
gdjs.gameCode.GDhardObjects2.length = 0;
gdjs.gameCode.GDeasyObjects1.length = 0;
gdjs.gameCode.GDeasyObjects2.length = 0;
gdjs.gameCode.GDmediumObjects1.length = 0;
gdjs.gameCode.GDmediumObjects2.length = 0;
gdjs.gameCode.GDcontrolsObjects1.length = 0;
gdjs.gameCode.GDcontrolsObjects2.length = 0;
gdjs.gameCode.GDOperatorPlusBitmapTextObjects1.length = 0;
gdjs.gameCode.GDOperatorPlusBitmapTextObjects2.length = 0;

gdjs.gameCode.eventsList2(runtimeScene);
gdjs.gameCode.GDGuyObjects1.length = 0;
gdjs.gameCode.GDGuyObjects2.length = 0;
gdjs.gameCode.GDplatformObjects1.length = 0;
gdjs.gameCode.GDplatformObjects2.length = 0;
gdjs.gameCode.GDNew3DBoxObjects1.length = 0;
gdjs.gameCode.GDNew3DBoxObjects2.length = 0;
gdjs.gameCode.GDNewSpriteObjects1.length = 0;
gdjs.gameCode.GDNewSpriteObjects2.length = 0;
gdjs.gameCode.GDScore_9595barObjects1.length = 0;
gdjs.gameCode.GDScore_9595barObjects2.length = 0;
gdjs.gameCode.GDNewTextObjects1.length = 0;
gdjs.gameCode.GDNewTextObjects2.length = 0;
gdjs.gameCode.GDNewSprite2Objects1.length = 0;
gdjs.gameCode.GDNewSprite2Objects2.length = 0;
gdjs.gameCode.GDhardObjects1.length = 0;
gdjs.gameCode.GDhardObjects2.length = 0;
gdjs.gameCode.GDeasyObjects1.length = 0;
gdjs.gameCode.GDeasyObjects2.length = 0;
gdjs.gameCode.GDmediumObjects1.length = 0;
gdjs.gameCode.GDmediumObjects2.length = 0;
gdjs.gameCode.GDcontrolsObjects1.length = 0;
gdjs.gameCode.GDcontrolsObjects2.length = 0;
gdjs.gameCode.GDOperatorPlusBitmapTextObjects1.length = 0;
gdjs.gameCode.GDOperatorPlusBitmapTextObjects2.length = 0;


return;

}

gdjs['gameCode'] = gdjs.gameCode;
