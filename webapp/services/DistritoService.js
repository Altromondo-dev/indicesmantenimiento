sap.ui.define([
	"transener/indiceMantenimiento/services/oDataService"
], function(oDataService) {
	"use strict";

	return {
		_entitySet: "/DistritosSet",

		get: function(_readODataOnSuccess,_readODataOnError, filters) {
			var odataModel = oDataService.getModel();
			odataModel.read(this._entitySet, {
				filters: filters,
				success: _readODataOnSuccess,
				error: _readODataOnError
			});
		}

	};
});