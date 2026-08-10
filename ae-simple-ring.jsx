// Simple Ring 2.0 //

////////  THINGS TO DO STILL ////////
/*

Vertical (portrait) label section is now built in createIndex() -- labels sit
below the rings instead of to the right when height >= width. The exact
position multipliers (.68 / .015) are untested defaults, adjustable afterward
via "Label X/Y Position" on MASTER CONTROL -- verify visually and retune.

Set this up to be a template export?

*/



////// HELPERS ///////
function getRandom() {
    return Math.random();
}

// Keeps a slider and its numeric edittext in sync, with clamping/NaN protection.
function linkSliderAndEdit(slider, edit) {
    slider.onChanging = function () {
        edit.text = Math.round(slider.value);
    };
    edit.onChanging = function () {
        var val = Math.round(Number(edit.text));
        if (isNaN(val)) {
            val = slider.value;
        }
        val = Math.min(slider.maxvalue, Math.max(slider.minvalue, val));
        edit.text = val;
        slider.value = val;
    };
}



// SIMPLERING
// ==========
var simpleRing = new Window("dialog");
    simpleRing.text = "Simple Ring";
    simpleRing.orientation = "column";
    simpleRing.alignChildren = ["center","top"];
    simpleRing.spacing = 10;
    simpleRing.margins = 16;


// PANEL1
// ======
var panel1 = simpleRing.add("panel", undefined, undefined, {name: "panel1"});
    panel1.preferredSize.width = 209;
    panel1.orientation = "column";
    panel1.alignChildren = ["left","top"];
    panel1.spacing = 10;
    panel1.margins = 10;

// GROUP1
// ======
var group1 = panel1.add("group", undefined, {name: "group1"});
    group1.orientation = "row";
    group1.alignChildren = ["left","center"];
    group1.spacing = 10;
    group1.margins = 0;

var statictext1 = group1.add("statictext", undefined, undefined, {name: "statictext1"});
    statictext1.text = "Total Rings:";

var dropdown1_array = ["1 Ring","2 Rings","3 Rings","4 Rings","5 Rings","6 Rings","7 Rings","8 Rings","9 Rings","10 Rings"];
var dropdown1 = group1.add("dropdownlist", undefined, undefined, {name: "dropdown1", items: dropdown1_array});
    dropdown1.selection = 0;
    dropdown1.preferredSize.width = 106;

// PANEL1
// ======
var divider1 = panel1.add("panel", undefined, undefined, {name: "divider1"});
    divider1.alignment = "fill";

var checkbox1 = panel1.add("checkbox", undefined, undefined, {name: "checkbox1"});
    checkbox1.text = "Stagger Animation";
    checkbox1.value = false;
    checkbox1.enabled = false;

var checkbox2 = panel1.add("checkbox", undefined, undefined, {name: "checkbox2"});
    checkbox2.text = "Create Labels";
    checkbox2.value = false;
    checkbox2.enabled = false;

    dropdown1.onChange = function () {
        var ringsSelected = this.selection.index != 0;
        checkbox1.enabled = ringsSelected;
        checkbox2.enabled = ringsSelected;
    }

// GROUP2
// ======
var group2 = simpleRing.add("group", undefined, {name: "group2"});
    group2.orientation = "row";
    group2.alignChildren = ["left","center"];
    group2.spacing = 10;
    group2.margins = [0,10,0,0];

var button1 = group2.add("button", undefined, undefined, {name: "button1"});
    button1.text = "Let's Go!";

var button2 = group2.add("button", undefined, undefined, {name: "button2"});
    button2.text = "Cancel";

    button1.onClick = function() {
        if (!(app.project.activeItem instanceof CompItem)) {
            alert("Please select or open a composition before running Simple Ring.");
            return;
        }
        var ringAmount = dropdown1.selection.index + 1;
        var staggerCheck = checkbox1.value;
        var labelCheck = checkbox2.value;
        secondUI(ringAmount, labelCheck, staggerCheck);
        simpleRing.close();
        }

    button2.onClick = function() {
        simpleRing.close();
        }

simpleRing.show();





function secondUI(ringValue, labelCheck, staggerCheck) {

    // SIMPLERING_STEP2
    // ================
    var SimpleRing_Step2 = new Window("dialog");
    SimpleRing_Step2.text = "Simple Ring";
    SimpleRing_Step2.orientation = "column";
    SimpleRing_Step2.alignChildren = ["center","top"];
    SimpleRing_Step2.spacing = 10;
    SimpleRing_Step2.margins = 16;

    // GROUP1
    // ======
    var group1 = SimpleRing_Step2.add("group", undefined, {name: "group1"});
    group1.orientation = "row";
    group1.alignChildren = ["left","top"];
    group1.spacing = 10;
    group1.margins = 0;

    // GROUP2 / GROUP13 - left/right panel columns
    // =============================================
    var group2 = group1.add("group", undefined, {name: "group2"});
    group2.orientation = "column";
    group2.alignChildren = ["left","top"];
    group2.spacing = 10;
    group2.margins = 0;

    var group13 = group1.add("group", undefined, {name: "group13"});
    group13.orientation = "column";
    group13.alignChildren = ["left","top"];
    group13.spacing = 10;
    group13.margins = 0;

    // RING PANELS - one panel per ring, balanced across the two columns.
    // Reproduces the original hand-built layout: single column up to 5
    // rings, then split with the left column getting the larger half.
    // ====================================================================
    var sliders = [];
    var labelEdits = [];

    var leftColumnCount = (ringValue >= 6) ? Math.ceil(ringValue / 2) : ringValue;

    for (var i = 1; i <= ringValue; i++) {
        var targetGroup = (i <= leftColumnCount) ? group2 : group13;

        var panel = targetGroup.add("panel", undefined, undefined, {name: "panel" + i});
        panel.orientation = "column";
        panel.alignChildren = ["left","top"];
        panel.spacing = 10;
        panel.margins = 10;

        if (labelCheck) {
            var labelGroup = panel.add("group", undefined, {name: "labelGroup" + i});
            labelGroup.orientation = "row";
            labelGroup.alignChildren = ["left","center"];
            labelGroup.spacing = 10;
            labelGroup.margins = 0;

            var labelStatic = labelGroup.add("statictext", undefined, undefined, {name: "labelStatic" + i});
            labelStatic.text = "Label " + i + ":";

            var labelEdit = labelGroup.add('edittext {properties: {name: "labelEdit' + i + '"}}');
            labelEdit.text = "(Label " + i + ")";
            labelEdit.preferredSize.width = 297;
            labelEdits.push(labelEdit);

            var labelDivider = panel.add("panel", undefined, undefined, {name: "labelDivider" + i});
            labelDivider.alignment = "fill";
        }

        var valueGroup = panel.add("group", undefined, {name: "valueGroup" + i});
        valueGroup.orientation = "row";
        valueGroup.alignChildren = ["left","center"];
        valueGroup.spacing = 10;
        valueGroup.margins = 0;

        var valueStatic = valueGroup.add("statictext", undefined, undefined, {name: "valueStatic" + i});
        valueStatic.text = "Value " + i + ":";

        var slider = valueGroup.add("slider", undefined, undefined, undefined, undefined, {name: "slider" + i});
        slider.minvalue = 0;
        slider.maxvalue = 100;
        slider.value = 50;
        slider.preferredSize.width = 247;
        sliders.push(slider);

        var valueEdit = valueGroup.add('edittext {justify: "center", properties: {name: "valueEdit' + i + '"}}');
        valueEdit.text = "50";
        valueEdit.preferredSize.width = 40;

        linkSliderAndEdit(slider, valueEdit);
    }

    // SIMPLERING_STEP2
    // ================
    var divider11 = SimpleRing_Step2.add("panel", undefined, undefined, {name: "divider11"});
    divider11.alignment = "fill";

    // GROUP24
    // =======
    var group24 = SimpleRing_Step2.add("group", undefined, {name: "group24"});
    group24.orientation = "row";
    group24.alignChildren = ["left","center"];
    group24.spacing = 10;
    group24.margins = [0,10,0,0];

    var button1 = group24.add("button", undefined, undefined, {name: "button1"});
    button1.text = "Ok!";
    button1.preferredSize.width = 71;

    var button2 = group24.add("button", undefined, undefined, {name: "button2"});
    button2.text = "Cancel";
    button2.preferredSize.width = 71;

    button1.onClick = function() {
        var valuesArray = [];
        var labelsArray = [];

        for (var i = 0; i < sliders.length; i++) {
            valuesArray.push(sliders[i].value);
            if (labelCheck) {
                labelsArray.push(labelEdits[i].text);
            }
        }

        /////// RING LAUNCH ///////
        if (ringValue == 1) {
            singleRing(valuesArray[0]);
        } else {
            multiRing(ringValue, valuesArray, labelsArray, staggerCheck);
        }
        SimpleRing_Step2.close();
    }

    button2.onClick = function() {
        SimpleRing_Step2.close();
        }


    SimpleRing_Step2.show();



    ////// SINGLE RING ///////
    function singleRing(ringValue) {
        //Set Up
        var scriptName = "Single Ring Graph";
        var curItem = app.project.activeItem;

        var detVar;
        if (curItem.height >= curItem.width) {
            detVar = curItem.width;
        } else {
            detVar = curItem.height;
        }

        // ARRAYS
        var ringAmount = 1;

        //Global Values
        var ringDefaultSize = detVar / 3;
        var ringDefaultStroke = detVar / 36;
        var ringDefaultSpacer = detVar / 10.8;
        var masterAmt = ringValue;

        app.beginUndoGroup(scriptName);
        try {

            var shapeLayer = curItem.layers.addShape();
            shapeLayer.name = "Ring";

            var baseGroup = shapeLayer.property("Contents").addProperty("ADBE Vector Group");
            baseGroup.name = "Base Group";

            //Create Circle Base
            var pathGroup = shapeLayer.property("Contents").property("Base Group").property("Contents").addProperty("ADBE Vector Shape - Ellipse");
            pathGroup.name = "Circle Path";
            pathGroup.property("Size").expression = "x = thisComp.layer(\"MASTER CONTROL\").effect(\"First Ring Diameter\")(\"Slider\"); [x, x];";

            //Create Circle Base Stroke
            var strokeGroup = shapeLayer.property("Contents").property("Base Group").property("Contents").addProperty("ADBE Vector Graphic - Stroke");
            strokeGroup.name = "Stroke";
            strokeGroup.property("Stroke Width").expression = "thisComp.layer(\"MASTER CONTROL\").effect(\"Ring Width\")(\"Slider\");";
            strokeGroup.property("Line Cap").setValue(2);
            strokeGroup.property("Color").setValue([.5, .5, .5]);
            strokeGroup.property("Opacity").setValue(35);

            //Duplicate Circle Base
            var animateGroup = baseGroup.duplicate();

            //Resolve New Layer name and values
            animateGroup.name = "Animate Group";
            var AniCircleGroup = shapeLayer.property("Contents").property("Animate Group").property("Contents").property("Circle Path");
            AniCircleGroup.property("Size").expression = "content(\"Base Group\").content(\"Circle Path\").size";
            var AniStrokeGroup = shapeLayer.property("Contents").property("Animate Group").property("Contents").property("Stroke");
            AniStrokeGroup.name = "Animated Stroke";
            AniStrokeGroup.property("Stroke Width").expression = "content(\"Base Group\").content(\"Stroke\").strokeWidth+1";
            AniStrokeGroup.property("Color").expression = "thisComp.layer(\"MASTER CONTROL\").effect(\"Ring Color\")(\"Color\")";
            AniStrokeGroup.property("Opacity").setValue(100);


            //Add animated Stroke
            var AniTrimGroup = shapeLayer.property("Contents").property("Animate Group").property("Contents").addProperty("ADBE Vector Filter - Trim")
            AniTrimGroup.property("End").setValueAtTime(0, 0);
            AniTrimGroup.property("End").setValueAtTime(1.5, masterAmt);
            AniTrimGroup.property("End").setTemporalEaseAtKey(2, [new KeyframeEase(0.8, 100)]);

            //  CREATE TEXT //
            //Main Text Layer
            curItem.layers.addText(masterAmt);
            var textLayer = curItem.layer(1);
            textLayer.name = "Value";
            textLayer.label = 2;

            //Main Text Re-figure
            var centerNum = textLayer.property("ADBE Text Properties").property("ADBE Text Document");
            var centerDoc = centerNum.value;
            centerDoc.resetCharStyle();
            centerDoc.resetParagraphStyle();
            centerDoc.fillColor = [1, 1, 1];
            centerDoc.justification = ParagraphJustification.CENTER_JUSTIFY;
            centerDoc.font = "Arial-BoldMT";
            centerDoc.fontSize = detVar * .165;
            centerNum.setValue(centerDoc);

            //Move Text Anchor Point
            textLayer.anchorPoint.expression = "x = 0; y = (thisLayer.sourceRectAtTime().height/2)*-1; [x,y]"

            //Connect Source Text to Value
            textLayer.property("Source Text").expression = "Math.round(thisComp.layer(thisLayer.index+1).content(\"Animate Group\").content(\"Trim Paths 1\").end)"

            //Add Opacity expression
            textLayer.property("Opacity").expression = "if(thisComp.layer(\"MASTER CONTROL\").effect(\"Show Text Values\")(\"Checkbox\")==true){100}else{0}";

            //Add Resize expression
            textLayer.property("Scale").expression = "var x = 100 + thisComp.layer(\"MASTER CONTROL\").effect(\"Text Resize\")(\"Slider\");[x,x]"


            // CREATE MASTER NULL //
            //Add Null Object
            curItem.layers.addNull();
            var masterNull = curItem.layer(1);
            masterNull.label = 13;
            masterNull.anchorPoint.setValue([50, 50]);
            masterNull.position.setValue([curItem.width / 2, curItem.height / 2]);

            //Set other Animation Properties
            masterNull.Effects.addProperty("Slider Control");
            masterNull.property("Effects").property("Slider Control").property("Slider").setValue(ringDefaultSize);

            masterNull.Effects.addProperty("Slider Control");
            masterNull.property("Effects").property("Slider Control 2").property("Slider").setValue(ringDefaultSpacer);

            masterNull.Effects.addProperty("Slider Control");
            masterNull.property("Effects").property("Slider Control 3").property("Slider").setValue(ringDefaultStroke);

            masterNull.Effects.addProperty("Slider Control");
            masterNull.property("Effects").property("Slider Control 4").property("Slider").setValue(0);

            masterNull.Effects.addProperty("Checkbox Control");
            masterNull.property("Effects").property("Checkbox Control").property("Checkbox").setValue(true);

            //Rename Properties
            masterNull.name = "MASTER CONTROL";
            masterNull.property("Effects").property("Slider Control").name = "First Ring Diameter";
            masterNull.property("Effects").property("Slider Control 2").name = "Ring Spacing";
            masterNull.property("Effects").property("Slider Control 3").name = "Ring Width";
            masterNull.property("Effects").property("Slider Control 4").name = "Text Resize";
            masterNull.property("Effects").property("Checkbox Control").name = "Show Text Values";

            //Color
            masterNull.Effects.addProperty("Color Control")
            masterNull.property("Effects").property("Color Control").property("Color").setValue([getRandom(), getRandom(), getRandom()]);
            masterNull.property("Effects").property("Color Control").name = "Ring Color";

            // Determine Stop Point for Master Null Link and Link
            var stopMasterNull = 3;

            for (var x = 2; x <= stopMasterNull; x++) {
                if (curItem.layer(x).index % 2 == 0) {
                    curItem.layer(x).parent = masterNull;
                }
            }

            //Precompose All Layers that were just made
            var precomposeArray = [];
            for (var p = 1; p <= 3; p++) {
                precomposeArray.push(p);
            }

            curItem.layers.precompose(precomposeArray, "Single Ring Graph", true);
            curItem.layer(1).label = 11;

        } finally {
            app.endUndoGroup();
        }
    }




    /////  MULTI RING  ///////
    function multiRing(totalRings, totalValues, totalLabels, stagger) {

        //Set Up
        var scriptName = "Multi Ring Graph";
        var curItem = app.project.activeItem;

        var detVar;
        if (curItem.height >= curItem.width) {
            detVar = curItem.width;
        } else {
            detVar = curItem.height;
        }

        // ARRAYS
        var ringAmount = totalRings;
        var amountArray = totalValues;
        var labelArray = totalLabels;


        //Global Values
        var ringDefaultSize = detVar / 3;
        var ringDefaultStroke = detVar / 36;
        var ringDefaultSpacer = detVar / 10.8;
        var staggerAnimationCheck = stagger;
        var masterAmt = 50;

        if (ringAmount > 10) { ringAmount = 10 }
        var colorArray = [];
        for (var c = 0; c < ringAmount; c++) {
            colorArray[c] = [getRandom(), getRandom(), getRandom()];
        }

        app.beginUndoGroup(scriptName);
        try {

            /////// CREATE RINGS ///////
            for (var x = 1; x <= ringAmount; x++) {
                createRing(x, amountArray[x - 1], x == 1);
            }

            //Matte
            createMatte();
            for (var m = 3; m <= (ringAmount * 2) + 1; m++) {
                if (curItem.layer(m).index % 2 == 1) {
                    var trackLayer = curItem.layer(1);
                    curItem.layer(m).setTrackMatte(trackLayer, TrackMatteType.ALPHA_INVERTED);
                }
            }

            // CREATE MASTER NULL //
            //Add Null Object
            curItem.layers.addNull();
            var masterNull = curItem.layer(1);
            masterNull.label = 13;
            masterNull.anchorPoint.setValue([50, 50]);
            masterNull.position.setValue([curItem.width / 2, curItem.height / 2]);

            //Set other Animation Properties
            masterNull.Effects.addProperty("Slider Control");
            masterNull.property("Effects").property("Slider Control").property("Slider").setValue(ringDefaultSize);

            masterNull.Effects.addProperty("Slider Control");
            masterNull.property("Effects").property("Slider Control 2").property("Slider").setValue(ringDefaultSpacer);

            masterNull.Effects.addProperty("Slider Control");
            masterNull.property("Effects").property("Slider Control 3").property("Slider").setValue(ringDefaultStroke);

            masterNull.Effects.addProperty("Slider Control");
            masterNull.property("Effects").property("Slider Control 4").property("Slider").setValue(0);

            masterNull.Effects.addProperty("Checkbox Control");
            masterNull.property("Effects").property("Checkbox Control").property("Checkbox").setValue(true);

            //Rename Properties
            masterNull.name = "MASTER CONTROL";
            masterNull.property("Effects").property("Slider Control").name = "First Ring Diameter";
            masterNull.property("Effects").property("Slider Control 2").name = "Ring Spacing";
            masterNull.property("Effects").property("Slider Control 3").name = "Ring Width";
            masterNull.property("Effects").property("Slider Control 4").name = "Feather Tweak";
            masterNull.property("Effects").property("Checkbox Control").name = "Show Text Values";

            //Colors
            for (var cc = 0; cc < ringAmount; cc++) {
                masterNull.Effects.addProperty("Color Control")
                masterNull.property("Effects").property("Color Control").property("Color").setValue(colorArray[cc]);
                masterNull.property("Effects").property("Color Control").name = "Ring " + (cc + 1) + " Color";
            }

            // Determine Stop Point for Master Null Link and Link
            var stopMasterNull = (ringAmount*2)+2;

            for (var l = 2; l <= stopMasterNull; l++) {
                if (curItem.layer(l).index % 2 == 0) {
                    curItem.layer(l).parent = masterNull;
                }
            }

            if (labelCheck) {
                createIndex(ringAmount, labelArray);
                curItem.layer((ringAmount * 3) + 1).moveToBeginning();

                var labelMasterNull = curItem.layer(1);
                var labelMaster = curItem.layer((ringAmount * 3) - 1);
                labelMaster.parent = labelMasterNull;

                labelMasterNull.Effects.addProperty("Slider Control");
                labelMasterNull.property("Effects").property("Slider Control").property("Slider").setValue(labelMaster.transform.position.value[0]);
                labelMasterNull.Effects.addProperty("Slider Control");
                labelMasterNull.property("Effects").property("Slider Control 2").property("Slider").setValue(labelMaster.transform.position.value[1]);
                labelMasterNull.Effects.addProperty("Slider Control");
                labelMasterNull.property("Effects").property("Slider Control 3").property("Slider").setValue(labelMaster.transform.scale.value[0]);

                labelMasterNull.property("Effects").property("Slider Control").name = "Label X Position";
                labelMasterNull.property("Effects").property("Slider Control 2").name = "Label Y Position";
                labelMasterNull.property("Effects").property("Slider Control 3").name = "Label Scale";


                labelMaster.transform.position.expression = "x = thisComp.layer(\"MASTER CONTROL\").effect(\"Label X Position\")(\"Slider\"); y = thisComp.layer(\"MASTER CONTROL\").effect(\"Label Y Position\")(\"Slider\"); [x,y]";
                labelMaster.transform.scale.expression = "x = thisComp.layer(\"MASTER CONTROL\").effect(\"Label Scale\")(\"Slider\"); y = x; [x,y]";
            }

            //Move to Correct Time
            if (staggerAnimationCheck) {
                app.project.activeItem.time = (ringAmount-1)+1.5;
            } else {
                app.project.activeItem.time = 1.5;
            }

            //Calculate how many Layers were made
            var totalLayersMultiple = labelCheck ? 5 : 2;
            var precompFinalAmount = (totalLayersMultiple*ringAmount) + 2;


            //Precompose All Layers that were just made
            var precomposeArray = [];
            for (var i = 1; i <= precompFinalAmount; i++) {
                precomposeArray.push(i);
            }

            curItem.layers.precompose(precomposeArray, "Multi Ring Graph", true);
            curItem.layer(1).label = 11;

        } finally {
            app.endUndoGroup();
        }

        ////// FUNCTIONS /////

        //Create a ring. isFirst=true builds the base ring driven directly by the
        //master "First Ring Diameter" slider; every later ring builds off the
        //previous ring's size plus the "Ring Spacing" slider.
        function createRing(ringNumber, ringValue, isFirst) {
            //Create Ring
            var shapeLayer = curItem.layers.addShape();
            shapeLayer.name = "Ring " + ringNumber;

            var baseGroup = shapeLayer.property("Contents").addProperty("ADBE Vector Group");
            baseGroup.name = "Base Group";

            //Create Circle Base
            var pathGroup = shapeLayer.property("Contents").property("Base Group").property("Contents").addProperty("ADBE Vector Shape - Ellipse");
            pathGroup.name = "Circle Path";
            if (isFirst) {
                pathGroup.property("Size").expression = "x = thisComp.layer(\"MASTER CONTROL\").effect(\"First Ring Diameter\")(\"Slider\"); [x, x];";
            } else {
                pathGroup.property("Size").expression = "var spacer = thisComp.layer(\"MASTER CONTROL\").effect(\"Ring Spacing\")(\"Slider\"); var x = thisComp.layer(thisLayer.index+2).content(\"Base Group\").content(\"Circle Path\").size[0] + spacer; [x,x]";
            }

            //Create Circle Base Stroke
            var strokeGroup = shapeLayer.property("Contents").property("Base Group").property("Contents").addProperty("ADBE Vector Graphic - Stroke");
            strokeGroup.name = "Stroke";
            strokeGroup.property("Stroke Width").expression = "thisComp.layer(\"MASTER CONTROL\").effect(\"Ring Width\")(\"Slider\");";
            strokeGroup.property("Line Cap").setValue(2);
            strokeGroup.property("Color").setValue([.5, .5, .5]);
            strokeGroup.property("Opacity").setValue(35);

            //Duplicate Circle Base
            var animateGroup = baseGroup.duplicate();

            //Resolve New Layer name and values
            animateGroup.name = "Animate Group";
            var AniCircleGroup = shapeLayer.property("Contents").property("Animate Group").property("Contents").property("Circle Path");
            AniCircleGroup.property("Size").expression = "content(\"Base Group\").content(\"Circle Path\").size";
            var AniStrokeGroup = shapeLayer.property("Contents").property("Animate Group").property("Contents").property("Stroke");
            AniStrokeGroup.name = "Animated Stroke";
            AniStrokeGroup.property("Stroke Width").expression = "content(\"Base Group\").content(\"Stroke\").strokeWidth+1";
            AniStrokeGroup.property("Color").expression = "thisComp.layer(\"MASTER CONTROL\").effect(\"Ring " + ringNumber + " Color\")(\"Color\")";
            AniStrokeGroup.property("Opacity").setValue(100);


            //Add animated Stroke
            var AniTrimGroup = shapeLayer.property("Contents").property("Animate Group").property("Contents").addProperty("ADBE Vector Filter - Trim")
            if (!staggerAnimationCheck) {
                AniTrimGroup.property("End").setValueAtTime(0, 0);
                AniTrimGroup.property("End").setValueAtTime(1.5, ringValue);

                AniTrimGroup.property("End").setTemporalEaseAtKey(2, [new KeyframeEase(0.8, 100)]);

            } else {
                var aniDuration = 1;
                var startTime = (aniDuration * ringNumber) - aniDuration;
                AniTrimGroup.property("End").setValueAtTime(startTime, 0);
                AniTrimGroup.property("End").setValueAtTime(startTime + 1.5, ringValue);

                AniTrimGroup.property("End").setTemporalEaseAtKey(2, [new KeyframeEase(0.8, 100)]);

            }

            //  CREATE TEXT //
            //Main Text Layer
            curItem.layers.addText(masterAmt);
            var textLayer = curItem.layer(1);
            textLayer.name = "Value " + ringNumber;
            textLayer.label = 2;

            //Main Text Re-figure
            var centerNum = textLayer.property("ADBE Text Properties").property("ADBE Text Document");
            var centerDoc = centerNum.value;
            centerDoc.resetCharStyle();
            centerDoc.resetParagraphStyle();
            centerDoc.fillColor = [1, 1, 1];
            centerDoc.justification = ParagraphJustification.RIGHT_JUSTIFY;
            centerDoc.font = "Arial-BoldMT";
            centerDoc.fontSize = detVar * .0375;
            centerNum.setValue(centerDoc);

            //Move Text Anchor Point
            textLayer.anchorPoint.expression = "x = 0; y = (thisLayer.sourceRectAtTime().height/2)*-1; [x,y]"

            //Move Text Posistion
            var xSpacing = detVar / 216
            textLayer.position.expression = "ringSize = thisComp.layer(\"Ring 1\").content(\"Animate Group\").content(\"Circle Path\").size[0]; spacer = (thisComp.layer(\"MASTER CONTROL\").effect(\"Ring Spacing\")(\"Slider\")*(" + ringNumber + "-1)); masterNullPositionX =thisComp.layer(\"MASTER CONTROL\").transform.position[0]; masterNullPositionY =thisComp.layer(\"MASTER CONTROL\").transform.position[1]; x = masterNullPositionX-" + xSpacing + "; y = ((ringSize/2-(masterNullPositionY))+(spacer/2))*-1; [x,y]";

            //Connect Source Text to Value
            textLayer.property("Source Text").expression = "Math.round(thisComp.layer(thisLayer.index+1).content(\"Animate Group\").content(\"Trim Paths 1\").end)"

            //Add Opacity expression
            textLayer.property("Opacity").expression = "if(thisComp.layer(\"MASTER CONTROL\").effect(\"Show Text Values\")(\"Checkbox\")==true){100}else{0}";
        }

        //Create Matte
        function createMatte() {
            var y = curItem.height;
            var x = curItem.width;

            //Create solid
            curItem.layers.addSolid([1, 0, 1], "Matte", x, y, 1);
            var matteLayer = curItem.layer(1);

            //Create Mask and Move it into place
            var newMask = matteLayer.Masks.addProperty("Mask");
            newMask.inverted = true;
            var myMaskShape = newMask.property("maskShape");
            var myShape = myMaskShape.value;
            myShape.vertices = [[0 - (x / 2), 0], [x - (x / 2), 0], [x - (x / 2), y], [0 - (x / 2), y]];
            myShape.closed = true;
            myMaskShape.setValue(myShape);

            //Set Mask Feather
            newMask.maskFeather.setValue([x / 2, 0]);

            //Move Anchor Point and move into place
            matteLayer.anchorPoint.setValue([x, y]);
            matteLayer.position.setValue([x / 2, y / 2]);
            matteLayer.scale.expression = "x = (thisComp.layer(\"MASTER CONTROL\").effect(\"Ring Width\")(\"Slider\")*.1)+1+(thisComp.layer(\"MASTER CONTROL\").effect(\"Feather Tweak\")(\"Slider\")*.1); y = 50; [x,y];";
        }
    }

    //Create Index
    function createIndex(ringAmount, labelArray) {
        var curItem = app.project.activeItem;

        var detVar;
        if (curItem.height >= curItem.width) {
            detVar = curItem.width;
        } else {
            detVar = curItem.height;
        }

        //Move MasterNull up or down
        var masterNull = curItem.layer(1);
        var masterNullXpos = masterNull.transform.property("position").value[0];
        var masterNullYpos = masterNull.transform.property("position").value[1];

        if (curItem.height >= curItem.width) {
            masterNull.transform.position.setValue([masterNullXpos, curItem.height * .35]);
        } else {
            masterNull.transform.position.setValue([curItem.width * .35, masterNullYpos]);
        }

        for (var x = 1; x <= ringAmount; x++) {

            //Create Color Square
            var shapeLayer = curItem.layers.addShape();
            shapeLayer.name = "Label Square " + x;

            var baseGroup = shapeLayer.property("Contents").addProperty("ADBE Vector Group");
            baseGroup.name = "Rect Group";
            var pathGroup = shapeLayer.property("Contents").property("Rect Group").property("Contents").addProperty("ADBE Vector Shape - Rect");
            pathGroup.name = "Square Path";
            pathGroup.property("Size").setValue([(detVar * .0425) * 2, detVar * .0425]);
            pathGroup.property("Roundness").setValue(detVar * .0055);

            var fillGroup = shapeLayer.property("Contents").property("Rect Group").property("Contents").addProperty("ADBE Vector Graphic - Fill");
            fillGroup.property("Color").expression = "thisComp.layer(\"MASTER CONTROL\").effect(\"Ring " + x + " Color\")(\"Color\")";

            //Create Text for each
            curItem.layers.addText();
            var indexLayer = curItem.layer(1);
            indexLayer.name = "Label " + x;
            indexLayer.property("Source Text").setValue(labelArray[x - 1]);

            var indexLayerX = indexLayer.property("ADBE Text Properties").property("ADBE Text Document");
            var indexLayerX1 = indexLayerX.value;
            indexLayerX1.resetCharStyle();
            indexLayerX1.resetParagraphStyle();
            indexLayerX1.fillColor = [1, 1, 1];
            indexLayerX1.justification = ParagraphJustification.LEFT_JUSTIFY;
            indexLayerX1.font = "Arial-BoldMT";
            indexLayerX1.fontSize = detVar * .0375;
            indexLayerX.setValue(indexLayerX1);

            //Move the Rectangle into Place
            shapeLayer.anchorPoint.setValue([(detVar * .0425) * 1.5, detVar * .0425 / 2]);

            //Create label Null and attach the square and the text to it
            curItem.layers.addNull();
            curItem.layer(1).name = "Label Null " + x;
            curItem.layer(1).label = 14;
            curItem.layer(2).parent = curItem.layer(1);
            curItem.layer(3).parent = curItem.layer(1);

            curItem.layer(2).transform.position.setValue([0, detVar * -.0088]);

            //Move All Labels into Place
            if (x >= 2) {
                curItem.layer(1).parent = curItem.layer(((x - 1) * 3) + 1);
                curItem.layer(1).transform.position.setValue([0, (detVar * .075) * (x - 1)]);
            }
        }

        //Scale Label Null down
        curItem.layer((ringAmount * 3) - 2).transform.scale.setValue([70, 70]);

        //Figure out the position of the Label Null.
        //Square/landscape comps: MASTER CONTROL shifted left (see above), so the
        //label list sits in the freed-up right-hand section, vertically centered.
        //Portrait/vertical comps: MASTER CONTROL shifted up instead, so the label
        //list sits below the rings, horizontally centered. These are just sensible
        //starting defaults -- "Label X/Y Position" on MASTER CONTROL can be nudged
        //afterward.
        var labelPosX, labelPosY;
        if (curItem.height >= curItem.width) {
            labelPosX = curItem.width / 2;
            labelPosY = (curItem.height * .68) + ((curItem.height * .015) * (ringAmount - 1));
        } else {
            labelPosX = curItem.width * .6357;
            labelPosY = (curItem.height / 2) - ((curItem.height * .05) * ((ringAmount - 1) / 2));
        }
        curItem.layer((ringAmount * 3) - 2).transform.position.setValue([labelPosX, labelPosY]);
    }
}
