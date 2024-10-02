sap.ui.define([
	"transener/indiceMantenimiento/services/oDataService"
], function (oDataService) {
	"use strict";

	return {
		_entitySet: "/EstacionesSet",
		//Estaciones
		_getEstaciones: function (_readODataOnSuccess, _readODataOnError) {

			var odataModel = oDataService.getModel();
			odataModel.read(this._entitySet, {
				success: _readODataOnSuccess,
				error: _readODataOnError,
				filters: [new sap.ui.model.Filter({
					filters: [
						new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, 100),
						new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, 300)
					],
					and: false
				})]
			});
		}

	};
});