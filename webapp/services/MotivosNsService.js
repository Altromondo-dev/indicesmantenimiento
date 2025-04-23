sap.ui.define([
    // helpers
    
    "transener/indiceMantenimiento/services/oDataService",
    "transener/indiceMantenimiento/utils/ModelHelper"
], function (
    oDataService,
    ModelHelper
) {
    "use strict";

    return {
        _entitySet: "/MotivosSet",

        loadModel: function (codNovedad, empresa) {
            return new Promise((resolve, reject) => {
                var filters = [
                    new sap.ui.model.Filter("CodigoNovedad", sap.ui.model.FilterOperator.EQ, codNovedad),
                    new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, empresa)
                ];

                oDataService.getModel("TransenerOperaciones").read("/MotivosSet", {
                    filters: filters,
                    success: (data) => {
                        this._readODataOnSuccess(data);
                        resolve(data);
                    },
                    error: (error) => {
                        reject(error);
                    }
                });
            });
        },
        _readODataOnSuccess: function (data) {
            var aData = data.results
            ModelHelper.getModel("MotivosJsonModel").setData({
                Motivos: aData
            });
        },
    };
});
