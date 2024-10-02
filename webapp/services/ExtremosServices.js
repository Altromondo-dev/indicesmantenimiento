sap.ui.define([
	"transener/indiceMantenimiento/services/oDataService"
], function(oDataService) {
	"use strict";

	return {

		LoadExtremos : function(empresa, onSuccessCallback, onErrorCallback) {			
			var odataModel = oDataService.getModel();
			odataModel.read("/ExtremosPropiedadesSet", {		
				filters: [
                    new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, empresa)
                ],
				success: onSuccessCallback,
				error: onErrorCallback
			});
		}
	};
});