sap.ui.define([
	"transener/indiceMantenimiento/services/oDataService"
], function(oDataService) {
	"use strict";

	return {
		_entitySet: "/EstacionesSet",	

		_getUbicaciones: function(empresa, _readODataOnSuccess, _readODataOnError) {
			var filters = [new sap.ui.model.Filter({
				path: "Empresa",
				operator: sap.ui.model.FilterOperator.EQ,
				value1: empresa
			})];
			var odataModel = oDataService.getModel();
			odataModel.read(this._entitySet, {
				filters: filters,
				success: _readODataOnSuccess,
				error: _readODataOnError
			});
		}

	};
});