// var doc = app.activeDocument 
getLayers(SelectedLayers(), 0); 

function getLayers(layers, count)
{
    for (var i =0; i<layers.length; i++)
    {
        if(layers[i].typename == "LayerSet") 
        {  
            getLayers(layers[i].layers, count+1);//递归
         }
        else
         {
			var idslct = charIDToTypeID("slct");
			var desc9 = new ActionDescriptor();
			var idnull = charIDToTypeID("null");
			var ref4 = new ActionReference();
			var idLyr = charIDToTypeID("Lyr ");
			ref4.putName(idLyr, layers[i].name);
			desc9.putReference(idnull, ref4);
			var idMkVs = charIDToTypeID("MkVs");
			desc9.putBoolean(idMkVs, false);
			var idLyrI = charIDToTypeID("LyrI");
			var list1 = new ActionList();
			list1.putInteger(4);
			desc9.putList(idLyrI, list1);
			executeAction(idslct, desc9);
			var idnewPlacedLayer = stringIDToTypeID("newPlacedLayer");
			executeAction(idnewPlacedLayer, undefined, DialogModes.NO);
          }
    }
}

function SelectedLayers() {
	try{
		var ActLay = app.activeDocument.activeLayer;
		ActLay.allLocked = true; //lock all selected layers
		var LayerStack = app.activeDocument.artLayers.length;

		var selLayers = new Array();
		for(var i = 0; i <= LayerStack - 1; i++) {
			ActLay = app.activeDocument.layers[i]
			if (ActLay.allLocked == true) {selLayers.push(app.activeDocument.layers[i]);} // push all locked layers into an array
		}

		for (i = 0; i <= LayerStack - 1; i++) {
			var LAY = app.activeDocument.layers[i];
			LAY.allLocked = false; // unlock all locked Layers
		}

		return selLayers;
	}
	catch(e){/*alert(e);*/}
}