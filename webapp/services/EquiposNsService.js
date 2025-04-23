sap.ui.define([
	"transener/indiceMantenimiento/services/oDataService",
	"transener/indiceMantenimiento/utils/ModelHelper"
], function (oDataService, ModelHelper) {
	"use strict";

	return {
		_entitySet: "/NSEquiposSet",
		lineas: ["L1", "L2", "L3", "L4", "L5", "L6", "L9"],

		loadEquipos: function (tipo, estacion, codigo, empresa, model) {
			const aFilter = [
				new sap.ui.model.Filter("IEmpresa", sap.ui.model.FilterOperator.EQ, empresa),
				new sap.ui.model.Filter("IEqart", sap.ui.model.FilterOperator.EQ, tipo)
			];

			if (this.lineas.includes(tipo)) {
				estacion = null;
				codigo = null;
			}

			if (estacion) {
				aFilter.push(new sap.ui.model.Filter("Estacion", sap.ui.model.FilterOperator.EQ, estacion));
			}
			if (codigo) {
				aFilter.push(new sap.ui.model.Filter("Codigo", sap.ui.model.FilterOperator.EQ, codigo));
			}

			this.getEquiposPromise(aFilter)
				.then((data) => {
					const oTargetModel = model || ModelHelper.getModel("EquiposJsonModel");
					oTargetModel.setData({ Equipos: data.results });
				})
				.catch((error) => {
					console.error("Error al cargar Equipos", error);
				});
		},

		getEquiposPromise: function (aFilter) {
			const entity = this._entitySet;

			return new Promise((resolve, reject) => {
				oDataService.getModel("TransenerOperaciones").read(entity, {
					filters: aFilter,
					success: resolve,
					error: reject
				});
			});
		}
	};
});
