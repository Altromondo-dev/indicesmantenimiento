sap.ui.define([
	"transener/indiceMantenimiento/services/oDataService"
], function (oDataServices) {
	"use strict";

	return {
		LoadNovedades: function (onSuccessCallback, onErrorCallback, filters) {
			var odataModel = oDataServices.getModel();
			/*var url = "/destinations/IndicesFiles/Transener"; ///2018/0264/IAP264_18.doc
			$.get(url, function (data) {
				debugger;
			}).fail(function (err) {
				debugger;
			});*/
			if(!filters) filters = [];
			filters.push(new sap.ui.model.Filter({
				path: "Af",
				operator: sap.ui.model.FilterOperator.EQ,
				value1: "I"
			}));
			odataModel.read("/NovedadesServicioSet", {
				filters: filters,
				success: onSuccessCallback,
				error: onErrorCallback
			});
		},
		updateNovedad: function (mantenimiento, onSuccessCallback, onErrorCallback) {
			var odataModel = oDataServices.getModel();
			odataModel.update("/NovedadesServicioSet(IdNovedad='" + mantenimiento.IdNovedad +
							  "',Empresa='" + mantenimiento.Empresa + "')", mantenimiento, {
				success: onSuccessCallback,
				error: onErrorCallback,
				merge: false
			});
		}
	};
});