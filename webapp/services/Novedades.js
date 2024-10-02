sap.ui.define([
	"transener/indiceMantenimiento/services/oDataService"
], function( oDataService) {
	"use strict";

	return {
		_entitySet: "/NovedadesSet",	

		_getNovedades: function(_readODataOnSuccess,_readODataOnError) {
	
			var odataModel = oDataService.getModel();
			odataModel.read(this._entitySet, {
				success: _readODataOnSuccess,
				error: _readODataOnError
			});
		}

	};
});