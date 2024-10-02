sap.ui.jsfragment("transener.indiceMantenimiento.view.Forms.test", {
	createContent: function (oController) {
		var oButton = new sap.m.Button({
			text: "Hello World",
			press: [oController.doSomething, oController]
		});
		return oButton;
	}
});