sap.ui.define([
	"transener/indiceMantenimiento/services/oDataService"
], function (oDataServices) {
	"use strict";

	return {

		LoadNovedades: async function (filters) {
			var odataModel = oDataServices.getModel();
			if (!filters) filters = [];
			filters.push(new sap.ui.model.Filter({
				path: "Af",
				operator: sap.ui.model.FilterOperator.EQ,
				value1: "I"
			}));
			try {
				const oData = await new Promise((resolve, reject) => {
					odataModel.read("/NovedadesServicioSet", {
						// urlParameters: {
						// 	"$expand": "ComentariosSet,ENSRegXNS_NAV,PruebasXNS_nav,SenialXNS_nav"
						// },
						filters: filters,
						success: function (data) {
							resolve(data);
						},
						error: function (oError) {
							reject(oError);
						}
					});
				});
				return oData;
			} catch (error) {
				console.log(error);
				throw error;
			}
		},
		updateNovedad: async function (mantenimiento) {
			return new Promise(function (resolve, reject) {
				let entitySet = "/NovedadesServicioSet(IdNovedad='" + mantenimiento.IdNovedad + "',Empresa='" + mantenimiento.Empresa + "')";
				const odataModel = oDataServices.getModel();
				odataModel.update(entitySet, mantenimiento, {
					merge: true,
					success: function (data) {
						resolve(data);
					},
					error: function (error) {
						reject(error);
					}
				});
			});
		},
		loadNovedad: async function (id, { expand = true } = {}) {
    const odataModel = oDataServices.getModel();

    // Filtros base
    const aFilters = [
        new sap.ui.model.Filter({ path: "Af", operator: sap.ui.model.FilterOperator.EQ, value1: "I" })
    ];

    // Si viene un id, lo sumamos (ajustá el path si tu property se llama distinto)
    if (id !== undefined && id !== null && id !== "") {
        aFilters.push(new sap.ui.model.Filter({
            path: "IdNovedad",
            operator: sap.ui.model.FilterOperator.EQ,
            value1: String(id)
        }));
    }

    // Parámetros opcionales ($expand se puede desactivar)
    const urlParameters = {};
    if (expand) {
        urlParameters.$expand = "ComentariosSet,ENSRegXNS_NAV,PruebasXNS_nav,SenialXNS_nav";
    }

    try {
        const oData = await new Promise((resolve, reject) => {
            odataModel.read("/NovedadesServicioSet", {
                urlParameters,
                filters: aFilters,
                success: function (data) {
                   
                    resolve(data);
                },
                error: function (oError) {
                    reject(oError);
                }
            });
        });
        return oData;
    } catch (error) {
        jQuery.sap.log.error("Error en loadNovedad", error);
        throw error;
    }
}

	};
});