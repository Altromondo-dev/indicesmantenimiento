sap.ui.define([

], function() {
	"use strict";

	return {
		LoadMantenimiento: function(oView) {
			var path = jQuery.sap.getModulePath("transener.indiceMantenimiento");
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.attachRequestCompleted(oView, this.successCallback);
			oModel.loadData(path + "/mock/mock.json", "", true);
		},
		successCallback: function(response, oView) {
			var Mantenimiento = response.oSource.getData().Mantenimiento;
			var oModel = new sap.ui.model.json.JSONModel();

			oModel.setData({
				Mantenimiento: Mantenimiento
			});
			oView.setModel(oModel, "Mantenimiento");
			oView.getModel("Mantenimiento").setProperty("/Total", Mantenimiento.length)
		}
	};
});