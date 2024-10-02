sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"transener/indiceMantenimiento/services/MantenimientoServices"
], function (Controller, MantenimientoServices) {
	"use strict";

	return Controller.extend("transener.indiceMantenimiento.controller.Main", {

		getBaseURL: function () {

			//	debugger;

			var appId = this.getOwnerComponent().getManifestEntry("/sap.app/id");

			//var appId = this.getManifestEntry("/sap.app/id");
			var appPath = appId.replaceAll(".", "/");
			var appModulePath = jQuery.sap.getModulePath(appPath);

			var jsonModel = sap.ui.getCore().getModel("appCurrentInfo");
			//checks if the model exists
			if (!jsonModel) {
				jsonModel = new sap.ui.model.json.JSONModel();
				jsonModel.setSizeLimit(9999);
				jsonModel.appUrl = appModulePath;
				sap.ui.getCore().setModel(jsonModel, "appCurrentInfo");
				//initilializing = appModulePath; 
				jsonModel.setData({});
			}
			return appModulePath;

		},

		onInit: function () {
			// cdr migracion
			var cUrl = this.getBaseURL();
			var view = this.getView();
			MantenimientoServices.LoadMantenimiento(view);
		},
		onEditMant: function (oEvent) {
			var Mantenimiento = oEvent.getSource().getParent().getBindingContext("Mantenimiento").getObject();
			var oController = this;
			this.dialog = new sap.m.Dialog({
				width: "90%",
				title: "{i18n>FallasLinea}",
				content: [
					new sap.ui.layout.form.Form({
						editable: true,
						layout: new sap.ui.layout.form.ResponsiveGridLayout(),
						formContainers: [
							new sap.ui.layout.form.FormContainer({
								layoutData: new sap.ui.layout.GridData({
									span: "L6 M6 S12"
								}),
								formElements: [
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>nro_novedad}",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M3 S6"
											})
										}),
										fields: [
											new sap.m.Input({
												value: "{Mantenimiento>/Nro_Novedad}",
												enabled: false,
												layoutData: new sap.ui.layout.GridData({
													span: "L3 M3 S6"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Referencia}",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M3 S6"
											})
										}),
										fields: [
											new sap.m.Input({
												enabled: false,
												value: "{Mantenimiento>/Nro_Novedad}",
												layoutData: new sap.ui.layout.GridData({
													span: "L3 M3 S6"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										fields: [
											new sap.ui.core.HTML({
												content: "<hr/>"
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Novedad}",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M3 S12"
											})
										}),
										fields: [
											new sap.m.Input({
												enabled: false,
												value: "{Mantenimiento>/Tpo_Novedad}",
												layoutData: new sap.ui.layout.GridData({
													span: "L9 M9 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Tipo}",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M3 S12"
											})
										}),
										fields: [
											new sap.m.Input({
												enabled: false,
												layoutData: new sap.ui.layout.GridData({
													span: "L9 M9 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Ubicacion}",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M3 S12"
											})
										}),
										fields: [
											new sap.m.Input({
												enabled: false,
												layoutData: new sap.ui.layout.GridData({
													span: "L9 M9 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Equipo}",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M3 S12"
											})
										}),
										fields: [
											new sap.m.Input({
												enabled: false,
												value: "{Mantenimiento>/Equipo}",
												layoutData: new sap.ui.layout.GridData({
													span: "L9 M9 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										fields: [
											new sap.ui.core.HTML({
												content: "<hr/>"
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>IndisponibleDesde}",
											layoutData: new sap.ui.layout.GridData({
												span: "L4 M4 S12"
											})
										}),
										fields: [
											new sap.m.DateTimePicker({
												enabled: false,
												value: "{Mantenimiento>/Fecha}",
												layoutData: new sap.ui.layout.GridData({
													span: "L8 M8 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>IndisponibleHasta}",
											layoutData: new sap.ui.layout.GridData({
												span: "L4 M4 S12"
											})
										}),
										fields: [
											new sap.m.DateTimePicker({
												enabled: false,
												layoutData: new sap.ui.layout.GridData({
													span: "L8 M8 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>TiempoInd}",
											layoutData: new sap.ui.layout.GridData({
												span: "L4 M4 S12"
											})
										}),
										fields: [
											new sap.m.TimePicker({
												enabled: false,
												layoutData: new sap.ui.layout.GridData({
													span: "L8 M8 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										fields: [
											new sap.ui.core.HTML({
												content: "<hr/>"
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Motivo}",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M3 S12"
											})
										}),
										fields: [
											new sap.m.Input({
												enabled: false,
												value: "{Mantenimiento>/Motivo}",
												layoutData: new sap.ui.layout.GridData({
													span: "L9 M9 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>cierre}",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M3 S12"
											})
										}),
										fields: [
											new sap.m.Input({
												enabled: false,
												layoutData: new sap.ui.layout.GridData({
													span: "L9 M9 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										fields: [
											new sap.ui.core.HTML({
												content: "<hr/>"
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>inicioIndisp}",
											layoutData: new sap.ui.layout.GridData({
												span: "L6 M6 S12"
											})
										}),
										fields: [
											new sap.m.DateTimePicker({
												enabled: false,
												value: "{Mantenimiento>/Inicio_Indisp_Mant}",
												layoutData: new sap.ui.layout.GridData({
													span: "L6 M6 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>finIndisp}",
											layoutData: new sap.ui.layout.GridData({
												span: "L6 M6 S12"
											})
										}),
										fields: [
											new sap.m.DateTimePicker({
												enabled: false,
												value: "{Mantenimiento>/Fin_Indisp_Mant}",
												layoutData: new sap.ui.layout.GridData({
													span: "L6 M6 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>RealizMantenimiento}",
											layoutData: new sap.ui.layout.GridData({
												span: "L6 M6 S6"
											})
										}),
										fields: [
											new sap.m.CheckBox({
												enabled: false,
												layoutData: new sap.ui.layout.GridData({
													span: "L6 M6 S6"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Horario}",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M3 S6"
											})
										}),
										fields: [
											new sap.m.Input({
												enabled: false,
												layoutData: new sap.ui.layout.GridData({
													span: "L5 M5 S6"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Decimal}",
											layoutData: new sap.ui.layout.GridData({
												span: "L2 M2 S6"
											})
										}),
										fields: [
											new sap.m.Input({
												enabled: false,
												layoutData: new sap.ui.layout.GridData({
													span: "L2 M2 S6"
												})
											})
										]
									}),
								]
							}),
							new sap.ui.layout.form.FormContainer({
								layoutData: new sap.ui.layout.GridData({
									span: "L6 M6 S12"
								}),
								formElements: [
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>FallaLAT}",
											layoutData: new sap.ui.layout.GridData({
												span: "L4 M4 S6"
											})
										}),
										fields: [
											new sap.m.CheckBox({
												layoutData: new sap.ui.layout.GridData({
													span: "L8 M8 S6"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Region}",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M3 S12"
											})
										}),
										fields: [
											new sap.m.ComboBox({
												layoutData: new sap.ui.layout.GridData({
													span: "L9 M9 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>MotivoFalla}",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M3 S12"
											})
										}),
										fields: [
											new sap.m.ComboBox({
												layoutData: new sap.ui.layout.GridData({
													span: "L9 M9 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>MotivoFalla}",
											layoutData: new sap.ui.layout.GridData({
												span: "L12 M12 S12"
											})
										}),
										fields: [
											new sap.m.TextArea({
												layoutData: new sap.ui.layout.GridData({
													span: "L12 M12 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Medidas}",
											layoutData: new sap.ui.layout.GridData({
												span: "L12 M12 S12"
											})
										}),
										fields: [
											new sap.m.TextArea({
												layoutData: new sap.ui.layout.GridData({
													span: "L12 M12 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Grupo}",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M3 S12"
											})
										}),
										fields: [
											new sap.m.ComboBox({
												layoutData: new sap.ui.layout.GridData({
													span: "L9 M9 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Motivo}",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M3 S12"
											})
										}),
										fields: [
											new sap.m.ComboBox({
												layoutData: new sap.ui.layout.GridData({
													span: "L9 M9 S12"
												})
											})
										]
									}),

								]
							}),
						]
					}),
				],
				buttons: [
					new sap.m.Button({
						icon: "sap-icon://decline",
						text: "{i18n>Cancelar}",
						press: function () {
							oController.dialogClose();
						}
					}),
					new sap.m.Button({
						icon: "sap-icon://document",
						text: "{i18n>Limpiar}"
					}),
					new sap.m.Button({
						icon: "sap-icon://save",
						text: "{i18n>Aplicar}",
						type: sap.m.ButtonType.Emphasized
					}).addStyleClass("right")
				]
			}).addStyleClass("CustomDialog");

			var i18nModel = this.getView().getModel("i18n");
			this.dialog.setModel(i18nModel, "i18n");
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setData(Mantenimiento);
			this.dialog.setModel(oModel, "Mantenimiento");
			this.dialog.open();
		},
		onSelectFilter: function () {
			var oController = this;
			this.dialog = new sap.m.Dialog({
				title: "{i18n>Busqueda}",
				content: [
					new sap.ui.layout.form.Form({
						editable: true,
						layout: new sap.ui.layout.form.ResponsiveGridLayout(),
						formContainers: [
							new sap.ui.layout.form.FormContainer({
								layoutData: new sap.ui.layout.GridData({
									span: "L6 M6 S12"
								}),
								formElements: [
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>verGNI}",
											layoutData: new sap.ui.layout.GridData({
												span: "L5 M5 S6"
											})
										}),
										fields: [
											new sap.m.CheckBox({
												layoutData: new sap.ui.layout.GridData({
													span: "L7 M7 S6"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Desde}",
											layoutData: new sap.ui.layout.GridData({
												span: "L4 M4 S12"
											})
										}),
										fields: [
											new sap.m.DatePicker({
												layoutData: new sap.ui.layout.GridData({
													span: "L8 M8 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Hasta}",
											layoutData: new sap.ui.layout.GridData({
												span: "L4 M4 S12"
											})
										}),
										fields: [
											new sap.m.DatePicker({
												layoutData: new sap.ui.layout.GridData({
													span: "L8 M8 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>GroupEquip}",
											layoutData: new sap.ui.layout.GridData({
												span: "L4 M4 S12"
											})
										}),
										fields: [
											new sap.m.ComboBox({
												layoutData: new sap.ui.layout.GridData({
													span: "L8 M8 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>GroupMotivo}",
											layoutData: new sap.ui.layout.GridData({
												span: "L4 M4 S12"
											})
										}),
										fields: [
											new sap.m.ComboBox({
												layoutData: new sap.ui.layout.GridData({
													span: "L8 M8 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Motivo}",
											layoutData: new sap.ui.layout.GridData({
												span: "L4 M4 S12"
											})
										}),
										fields: [
											new sap.m.ComboBox({
												layoutData: new sap.ui.layout.GridData({
													span: "L8 M8 S12"
												})
											})
										]
									}),
								]
							}),
							new sap.ui.layout.form.FormContainer({
								layoutData: new sap.ui.layout.GridData({
									span: "L6 M6 S12"
								}),
								formElements: [
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>indMant}",
											layoutData: new sap.ui.layout.GridData({
												span: "L5 M5 S6"
											})
										}),
										fields: [
											new sap.m.CheckBox({
												layoutData: new sap.ui.layout.GridData({
													span: "L7 M7 S6"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Desde}",
											layoutData: new sap.ui.layout.GridData({
												span: "L4 M4 S12"
											})
										}),
										fields: [
											new sap.m.DatePicker({
												layoutData: new sap.ui.layout.GridData({
													span: "L8 M8 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>Hasta}",
											layoutData: new sap.ui.layout.GridData({
												span: "L4 M4 S12"
											})
										}),
										fields: [
											new sap.m.DatePicker({
												layoutData: new sap.ui.layout.GridData({
													span: "L8 M8 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										fields: [
											new sap.ui.core.HTML({
												content: "<hr/>"
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>FiltroAdd} 1",
											layoutData: new sap.ui.layout.GridData({
												span: "L4 M4 S12"
											})
										}),
										fields: [
											new sap.m.ComboBox({
												layoutData: new sap.ui.layout.GridData({
													span: "L8 M8 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>FiltroAdd} 2",
											layoutData: new sap.ui.layout.GridData({
												span: "L4 M4 S12"
											})
										}),
										fields: [
											new sap.m.ComboBox({
												layoutData: new sap.ui.layout.GridData({
													span: "L8 M8 S12"
												})
											})
										]
									}),
									new sap.ui.layout.form.FormElement({
										label: new sap.m.Label({
											text: "{i18n>FiltroAdd} 3",
											layoutData: new sap.ui.layout.GridData({
												span: "L4 M4 S12"
											})
										}),
										fields: [
											new sap.m.ComboBox({
												layoutData: new sap.ui.layout.GridData({
													span: "L8 M8 S12"
												})
											})
										]
									}),
								]
							}),
						]
					}),
				],
				buttons: [
					new sap.m.Button({
						icon: "sap-icon://decline",
						text: "{i18n>Cancelar}",
						press: function () {
							oController.dialogClose();
						}
					}),
					new sap.m.Button({
						icon: "sap-icon://document",
						text: "{i18n>Limpiar}"
					}),
					new sap.m.Button({
						icon: "sap-icon://search",
						text: "{i18n>Aplicar}",
						type: sap.m.ButtonType.Emphasized
					}).addStyleClass("right")
				]
			}).addStyleClass("CustomDialog");
			var i18nModel = this.getView().getModel("i18n");
			this.dialog.setModel(i18nModel, "i18n");
			this.dialog.open();
		},
		onSearch: function () {

		},
		dialogClose: function () {
			this.dialog.close();
			this.dialog.destroy();
		}
	});
});