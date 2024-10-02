sap.ui.define([
	"transener/indiceMantenimiento/services/oDataService"
], function(oDataService) {
	"use strict";

	return {
		_entitySet: "/EquiposSet",	

		_getEquipos: function(Estacion, _readODataOnSuccess,_readODataOnError) {

			var odataModel = oDataService.getModel();
			odataModel.read(this._entitySet, {
				filters: [new sap.ui.model.Filter("Estacion", sap.ui.model.FilterOperator.EQ, Estacion)],
				success: _readODataOnSuccess,
				error: _readODataOnError
			});
		}

	};
});