sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/core/Fragment",
	"transener/indiceMantenimiento/services/NovedadesServices",
	"transener/indiceMantenimiento/services/TiposService",
	"transener/indiceMantenimiento/services/Novedades",
	"transener/indiceMantenimiento/services/EquiposService",
	"transener/indiceMantenimiento/services/UbicacionesService",
	"transener/indiceMantenimiento/services/Estaciones",
	"transener/indiceMantenimiento/services/oDataService",
	"transener/indiceMantenimiento/services/ExtremosServices",
	"transener/indiceMantenimiento/services/DistritoService",
	"transener/indiceMantenimiento/services/LicenciaService",
	"transener/indiceMantenimiento/services/OrdenesServices",
	"transener/indiceMantenimiento/utils/ModelHelper"
], function (Controller, Fragment, NovedadesServices, TiposService, Novedades, EquiposService, UbicacionesService, Estaciones,
	oDataService,
	ExtremosServices, DistritoService, LicenciaService, OrdenesService, ModelHelper) {
	"use strict";

	return Controller.extend("transener.indiceMantenimiento.controller.Main", {
		//Constantes
		ALL_VALUES: "all",

		getBaseURL: function () {

			var appId = this.getOwnerComponent().getManifestEntry("/sap.app/id");
			var appPath = appId.replaceAll(".", "/");
			var appModulePath = jQuery.sap.getModulePath(appPath);

			var jsonModel = sap.ui.getCore().getModel("appCurrentInfo");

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

			this.loadSociety();

			var newModel = new sap.ui.model.json.JSONModel({});

			this.getView().setModel(newModel, "NewNov");
			this.getView().setModel(new sap.ui.model.json.JSONModel({
				texto: "",
				visible: false
			}), "visibleModel");
			this.getView().setModel(new sap.ui.model.json.JSONModel({
				visible: true
			}), "visibleColumn");

			this.getView().setModel(new sap.ui.model.json.JSONModel({
				visible: true
			}), "visibleColumnFa");
			this.getView().setModel(new sap.ui.model.json.JSONModel({
				EnabledEmpresa: false
			}), "EnabledEmpresaModel");

			this.getView().setModel(new sap.ui.model.json.JSONModel({
				visible: false
			}), "NewMantVisibleA");
			this.getView().setModel(new sap.ui.model.json.JSONModel({
				visible: false
			}), "NewMantVisibleB");
			this.getView().setModel(new sap.ui.model.json.JSONModel([{
				IdReemplazo: "001",
				Descrip: "No Hubo reemplazo"
			}, {
				IdReemplazo: "002",
				Descrip: "Reemplazo de maquina"
			}, {
				IdReemplazo: "003",
				Descrip: "Reemplazo de bushings"

			}]), "reemplazos");
			this.getView().setModel(new sap.ui.model.json.JSONModel([{
				idSubMotivo: "001",
				DescripSubMotivo: "Actuo sin requerimiento(sobreactuó)"
			}, {
				idSubMotivo: "002",
				DescripSubMotivo: "No actuó ante el requerimiento(subactuó)"
			},]), "SubMotivos")

			this.getModel("GruposEquipos"); //crea el modelo
			this.getModel("Motivos"); //crea el modelo
			this.getModel("Causas"); //crea el modelo
			this.getModel("Filters"); //crea el modelo
			this.getModel("ExtremosModel"); //crea el modelo

		},
		afterEmpresa: function () {
			//this.callBack = function () {

			this.getLinePrueba(this.society);
			//comentado
			this.loadNovedadesModel();

			this.LoadMotivosFallaModel();
			//};
			this.LoadTiposModel();
			this.LoadNovedadesModel();
			this.LoadUbicacionModel();
			//this.LoadEquiposModel();
			this.loadPropiedadesExtremos();
			this.LoadRegionesModel();
			this.LoadGruposEquipos();

		},
		// loadSociety: function () {
		// 	var that = this;
		// 	var oModeld = oDataService.getModel();
		// 	oModeld.read("/EmpresaUsuarioSet", {
		// 		// urlParameters: {
		// 		// 	$expand: "TurnoUsuarioSet"
		// 		// },
		// 		//filters: filters,ty
		// 		success: function (data) {

		// 			var empresa = data.results[0].Empresa;

		// 			if (empresa == 999) {
		// 				that.InitSociety();
		// 			} else {

		// 				//that.InitSociety();
		// 				that.society = empresa;
		// 				that.afterEmpresa();
		// 			}
		// 		},
		// 		error: function (err) {
		// 			//do something;
		// 		}
		// 	});
		// },

		loadSociety: async function () {
			const that = this;
			let oBusyDialog = that.crearDialogoBusy();
			that.abrirDialogoBusy(oBusyDialog);
			let oModeld = oDataService.getModel();
			try {
				await new Promise((resolve, reject) => {
					oModeld.read("/EmpresaUsuarioSet", {
						success: function (data) {
							resolve(data);
							let empresa = data.results[0].Empresa;
							if (empresa == 999) {
								that.InitSociety();
								that.cerrarDialogoBusy(oBusyDialog);
							} else {
								that.society = empresa;
								that.fechaInicioCambio();
								that.afterEmpresa();
								that.cerrarDialogoBusy(oBusyDialog);
							}
						},
						error: function (oError) {
							reject(oError);
							that.cerrarDialogoBusy(oBusyDialog);
						}
					});
				});
			} catch (err) {
				console.log(error);
				throw error;
				that.cerrarDialogoBusy(oBusyDialog);
			}
		},

		// InitSociety: function () {
		// 	if (sessionStorage.getItem("empresa") == null || performance.navigation.type != 0) {
		// 		var fechaComp = 1;

		// 		//console.log(fechaComp);
		// 		this.dialogSociety = new sap.m.Dialog({
		// 			type: sap.m.DialogType.Message,
		// 			title: "Selección de Empresa",
		// 			escapeHandler: function (oPromise) {
		// 				oPromise.reject();
		// 				//console.log(oPromise);
		// 			},
		// 			content: [
		// 				new sap.m.VBox({
		// 					items: [
		// 						new sap.m.Label({
		// 							text: "Debe seleccionar la empresa:"
		// 						}),
		// 						new sap.m.Select({
		// 							change: [this.ValidateCombo, this],
		// 							selectedKey: "{Society>/Code}",
		// 							items: [
		// 								new sap.ui.core.Item({
		// 									key: "",
		// 									text: "Elija Uno"
		// 								}),
		// 								new sap.ui.core.Item({
		// 									key: "100",
		// 									text: "TRANSENER S.A."
		// 								}),
		// 								new sap.ui.core.Item({
		// 									key: "300",
		// 									text: "TRANSBA S.A."
		// 								})
		// 							]
		// 						})
		// 					]
		// 				})

		// 			],
		// 			buttons: [
		// 				new sap.m.Button({
		// 					icon: "sap-icon://save",
		// 					type: sap.m.ButtonType.Emphasized,
		// 					text: "Guardar",
		// 					press: [this.onSelectedSociety, this]
		// 				})
		// 			]
		// 		});
		// 		//CAMBIOS EZE
		// 		//this.afterEmpresa();

		// 	} else {
		// 		this.society = sessionStorage.getItem("empresa");
		// 		var fechaComp = 0;
		// 		this.afterEmpresa();

		// 	}
		// 	var oModel = new sap.ui.model.json.JSONModel();
		// 	this.dialogSociety.setModel(oModel, "Society");
		// 	this.dialogSociety.open();
		// },
		InitSociety: function () {
			var oNavigation = performance.getEntriesByType("navigation")[0];
			if (!sessionStorage.getItem("empresa") || (oNavigation && oNavigation.type !== "reload")) {
				this.dialogSociety = new sap.m.Dialog({
					type: sap.m.DialogType.Message,
					title: "Selección de Empresa",
					escapeHandler: function (oPromise) {
						oPromise.reject();
					},
					content: [
						new sap.m.VBox({
							items: [
								new sap.m.Label({ text: "Debe seleccionar la empresa:" }),
								new sap.m.Select({
									selectedKey: "{Society>/Code}",
									change: [this.ValidateCombo, this],
									items: {
										path: "Society>/Empresas",
										template: new sap.ui.core.Item({
											key: "{Society>Code}",
											text: "{Society>Name}"
										})
									}
								})
							]
						})
					],
					buttons: [
						new sap.m.Button({
							icon: "sap-icon://save",
							type: sap.m.ButtonType.Emphasized,
							text: "Guardar",
							press: [this.onSelectedSociety, this]
						})
					]
				});

				// Crear y asignar el modelo con datos de ejemplo
				var oModel = new sap.ui.model.json.JSONModel({
					Code: "",
					Empresas: [
						{ Code: "", Name: "Elija Uno" },
						{ Code: "100", Name: "TRANSENER S.A." },
						{ Code: "300", Name: "TRANSBA S.A." }
					]
				});

				this.dialogSociety.setModel(oModel, "Society");
				this.dialogSociety.open();
			} else {
				this.society = sessionStorage.getItem("empresa");
				this.afterEmpresa();
			}
		}
		,
		onSelectedSociety: function () {
			var society = this.dialogSociety.getModel("Society").getData().Code;

			if (society !== "" && typeof society !== "undefined") {
				this.society = society;
				this.afterEmpresa();
				//this.countEvent();
				this.dialogSociety.close();

			} else {
				//TODO
				/*MessageBox.alert("Debe seleccionar una de empresa!", {
					title: "Selección de Empresa"
				});*/
			}
		},

		ValidateCombo: function (oEvent) {
			var society = this.dialogSociety.getModel("Society").getData().Code;
			sessionStorage.setItem("empresa", society);
			if (society !== "") {
				oEvent.getSource().setValueState("None");
			} else {
				oEvent.getSource().setValueState("Error");
			}
		},

		onParameters: function () {
			//location.hash = "parametrosindices-Display?Empresa=" + this.society;
			location.hash = "ParametrosIndices-Display?Empresa=" + this.society;
		},
		fallaSelect: function (e) {
			var ee = e.mParameters.selected;
			//console.log(ee);
		},
		getLineFailureDialog: function (oEvent) {
			//console.log("this is a fragment");
			//"transener.indiceMantenimiento.view.Forms.LineFailure",
			if (!this.lineFailureDialog) {
				var fragment = sap.ui.jsfragment(
					"transener.indiceMantenimiento.view.Forms.LineFailure",
					this
				);
				this.getView().addDependent(fragment);
				this.lineFailureDialog = new sap.m.Dialog({
					title: "Fallas de Lineas",
					content: fragment,
					contentWidth: "90%"
				});
			}
			return this.lineFailureDialog;
			//this.getView().addDependent(this._valueHelpDialog3);
			//a.open();

		},

		getLinesUnavailabilityDialog: function (oEvent) {
			if (!this.LinesUnavailability) {
				var fragment = sap.ui.jsfragment(
					"transener.indiceMantenimiento.view.Forms.LinesUnavailability",
					this
				);
				this.getView().addDependent(fragment);
				this.LinesUnavailability = new sap.m.Dialog({
					title: "Indisponibilidad forzadas de líneas",
					content: fragment,
					contentWidth: "90%"
				});
			}
			return this.LinesUnavailability;
		},

		getTransformersDisconnectionDialog: function (oEvent) {
			if (!this.TransformersDisconnection) {
				var fragment = sap.ui.jsfragment(
					"transener.indiceMantenimiento.view.Forms.TransformersDisconnection",
					this
				);
				this.getView().addDependent(fragment);
				this.TransformersDisconnection = new sap.m.Dialog({
					title: "Desconexión para transformadores (o AU o RL o RB o RT o KS o CS o P*)",
					content: fragment,
					contentWidth: "90%"
				});
			}
			return this.TransformersDisconnection;

		},
		getEquipoDesc: function (equipo, equipos) {
			if (!equipo) {
				return equipo;
			}
			for (var i = equipos.length; i--;) {
				if (equipos[i].CodigoEquipo === equipo) {
					return equipos[i].DescEquipo;
				}
			}

			return equipo;
		},
		closeDialog: function (oEvent) {
			var element = oEvent.getSource();
			var className;
			while ((element = element.getParent())) {
				className = element.getMetadata().getName();
				if (className === "sap.m.Dialog") {
					element.close();
					return;
				}
			}
		},
		LoadRegionesModel: function () {
			this.onSuccesCallBackRegg();
		},
		onSuccesCallBackRegg: function () {
			var society = this.society;

			var Regiones = [];
			if (society == "100") {
				Regiones.push(
					// 	{
					// 	Name1: "Seleccione Región"
					// }, 
					{
						Name1: "Norte",
						Werks: "103"
					}, {

					Name1: "Reg. Centro Este",
					Werks: "102"
				}, {

					Name1: "Sur",
					Werks: "104"
				});
				var oModel = new sap.ui.model.json.JSONModel();
				oModel.setData({
					Regiones: Regiones
				});
				this.getView().setModel(oModel, "Regiones");
			} else {

				Regiones.push({
					Name1: "Seleccione Región"
				}, {
					Name1: "Norte",
					Werks: "113"
				}, {

					Name1: "Sur",
					Werks: "114"
				});
				var oModel = new sap.ui.model.json.JSONModel();
				oModel.setData({
					Regiones: Regiones
				});
				this.getView().setModel(oModel, "Regiones");

			}

		},
		onSuccessCallbackRegiones: function (data) {

			var Regiones = data.results;

			//console.log(Regiones);
			Regiones.unshift({
				Name1: "Seleccione Región",

			});
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setData({
				Regiones: Regiones
			});
			this.getView().setModel(oModel, "Regiones");
		},
		LoadMotivosModel: function (grupoEquipo, model, Motivomtto) {
			var filters = [];

			filters.push(new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, this.society));
			if (grupoEquipo) {
				filters.push(new sap.ui.model.Filter("Idgequipo", sap.ui.model.FilterOperator.EQ, grupoEquipo));
			}

			oDataService.getSet("/NSMotivosSet",
				jQuery.proxy(this.onSuccessCallbackMotivos, this, model, Motivomtto),
				jQuery.proxy(this.onErrorCallback, this),
				filters
			);
		},
		onSuccessCallbackMotivos: function (model, Motivomtto, data) {
			var Motivos = data.results;
			if (Motivos.length) {
				Motivos.unshift({
					Descrip: "Seleccione Motivo"
				});
			} else {
				Motivos.unshift({
					Descrip: "No hay motivos"
				});
			}
			var oModel = this.getModel(model);
			oModel.setData({
				Motivos: Motivos
			});
			var that = this;
			if (Motivomtto) {
				that.dialog.getModel("NewMant").setProperty("/Motivomtto", Motivomtto);
				/*Motivos.forEach(function (el) {
					if (Motivomtto == el.Idmotivo) {
						that.dialog.getModel("NewMant").setProperty("/Motivomtto", el.Idmotivo + " - " + el.Descrip);
						return;
					}
				});*/
			}

		},

		LoadCausasModel: function (grupo, motivo, model, Idcausa) {
			var filters = [];
			if (grupo) {
				filters.push(new sap.ui.model.Filter("Idgequipo", sap.ui.model.FilterOperator.EQ, grupo));
			}
			if (motivo) {
				filters.push(new sap.ui.model.Filter("Idmotivo", sap.ui.model.FilterOperator.EQ, motivo));
			}
			filters.push(new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, this.society));
			oDataService.getSet("/NSCausasSet",
				jQuery.proxy(this.onSuccessCallbackCausas, this, model, Idcausa),
				jQuery.proxy(this.onErrorCallback, this),
				filters

			);
		},
		onSuccessCallbackCausas: function (model, Idcausa, data) {
			var Causas = data.results;
			if (Causas.length) {
				Causas.unshift({
					Descrip: "Seleccione Causa"
				});
			} else {
				Causas.unshift({
					Descrip: "No hay Causas"
				});
			}
			var oModel = this.getModel(model);
			oModel.setData({
				Causas: Causas
			});
			if (Idcausa) {
				this.dialog.getModel("NewMant").setProperty("/Idcausa", Idcausa);
				/*Motivos.forEach(function (el) {
					if (Motivomtto == el.Idmotivo) {
						that.dialog.getModel("NewMant").setProperty("/Motivomtto", el.Idmotivo + " - " + el.Descrip);
						return;
					}
				});*/
			}
		},

		LoadGruposEquipos: function () {
			var filters = [
				new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, this.society)
			];
			oDataService.getSet("/NSGruposEquiposSet",
				//Success
				function (data) {
					//var Grupos = data.results;
					var oModel = this.getView().getModel("GruposEquipos");
					oModel.setData({
						Grupos: data.results
					});
				}.bind(this),
				//Error
				jQuery.proxy(this.onErrorCallback, this),
				filters
			);
		},

		// LoadGruposModel: function (gequipo) {
		// 	var filters = [];

		// 	if (gequipo) {
		// 		filters.push(new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, this.society));
		// 		filters.push(new sap.ui.model.Filter("IdGEquipo", sap.ui.model.FilterOperator.EQ, gequipo));
		// 	}

		// 	oDataService.getSet("/NSGruposMotivosSet",
		// 		jQuery.proxy(this.onSuccessCallbackGrupos, this),
		// 		jQuery.proxy(this.onErrorCallback, this),
		// 		filters
		// 	);
		// },

		// onSuccessCallbackGrupos: function (data) {
		// 	var Grupos = data.results;
		// 	// Grupos.unshift({
		// 	// 	Descrip: "Seleccione Grupo"
		// 	// });
		// 	var oModel = new sap.ui.model.json.JSONModel();
		// 	oModel.setData({
		// 		Grupos: Grupos
		// 	});
		// 	this.getView().setModel(oModel, "Grupos");
		// },
		LoadMotivosFallaModel: function () {
			oDataService.getSet("/FixedValuesSet",
				jQuery.proxy(this.onSuccessCallbackMotivosFalla, this),
				jQuery.proxy(this.onErrorCallback, this), [
				new sap.ui.model.Filter("Tabname", sap.ui.model.FilterOperator.EQ, "ZTAP_OP_NS_GRAL"),
				new sap.ui.model.Filter("Fieldname", sap.ui.model.FilterOperator.EQ, "MOTIVOFALLA")
			]
			);
		},
		onSuccessCallbackMotivosFalla: function (data) {
			var MotivosFalla = data.results;
			// MotivosFalla.unshift({
			// 	Valtext: "Seleccione Motivo de Falla"
			// });
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setData({
				MotivosFalla: MotivosFalla
			});
			this.getView().setModel(oModel, "MotivosFalla");
		},

		formatMotivoFalla: function (id, motivosFalla) {
			if (!id || !motivosFalla) return "";
			for (var i = 0; i < motivosFalla.length; i++) {
				if (motivosFalla[i].Valkey === id) return motivosFalla[i].Valtext
			}
			return "";
		},

		// loadNovedadesModel: function () {
		// 	var filters = [];
		// 	filters.push(new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, this.society));
		// 	NovedadesServices.LoadNovedades(
		// 		jQuery.proxy(this.onSuccessCallback, this),
		// 		jQuery.proxy(this.onErrorCallback, this),
		// 		filters
		// 	);
		// },
		loadNovedadesModel: function () {
			let that = this;
			var filters = [];
			let arregloPromesas = [];
			let oBusyDialog = that.crearDialogoBusy();
			let oTable = that.getView().byId("oIndiceTable");
			filters.push(new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, this.society));
			NovedadesServices.LoadNovedades(filters).then(function (data) {
				that.cargarMantenimiento(data);
			}).catch(function (error) {
				console.log(error);
			});

		},

		cargarMantenimiento: function (data) {
			//var mantMant=[];
			var Mantenimiento = data.results;
			// for(var i=0; i< Mantenimiento.length ; i++ ){
			// 	var mantenimientos=Mantenimiento[i]; 
			// 	if(mantenimientos["Estado"] =="GNI"){
			// 		if( mantenimientos["DescMotivo"] == "" && mantenimientos["DescCausa"] == ""){
			// 			 mantenimientos["Estado"]=="GN";
			// 		}

			// 	}
			// }
			var oModel = new sap.ui.model.json.JSONModel();
			//Mantenimiento
			Mantenimiento.map(function (el) {
				el.Penalizacammesa = el.Penalizacammesa === "S";

				//el.Recierre = el.Recierre === "S";
				//console.log(el.DescDistrito);
				//console.log(el.Recierre);
				el.Faltarecierre = el.Faltarecierre === "S";
				el.Fallalat = el.Fallalat === "S";
				el.Regulado = el.Regulado === "S";
				el.Exclcalcindice = el.Exclcalcindice === "S";
				el.Realizomantenimiento = el.Realizomantenimiento === "S";
				//el.Extremoa = el.Extremoa;
				//el.Extremob = el.Extremob;
				el.IniciomttoFecha = el.Iniciomtto;
				el.IniciomttoHora = el.Iniciomtto;
				el.FinmttoFecha = el.Finmtto;
				el.FinmttoHora = el.Finmtto;
				//el.Estado = el.Estado;

				// el.Extremo1 = el.Extremo1;
				// el.Extremo1km = el.Extremo1km;
				// el.Extremo1x = el.Extremo1x;

				// el.Extremo2 = el.Extremo2;
				// el.Extremo2km = el.Extremo2km;
				// el.Extremo2x = el.Extremo2x;

			});

			oModel.setData({
				Mantenimiento: Mantenimiento
			});
			oModel.setSizeLimit(1000);
			this.getView().setModel(oModel, "Mantenimiento");
			var ee = this.getView().setModel(oModel, "Mantenimiento");
			//var filters = this.getFilters();
			//ar mama = this.getView().byId("oIndiceTable").getBinding("items").getCurrentContexts();
			//this.getView().getModel("Mantenimiento").setProperty("/Total", this.onSearch));

			//this.onSearch();
			//this.fechaInitCambio();
			this.countEvent();

		},
		onSuccessCallback: function (data) {
			//var mantMant=[];
			var Mantenimiento = data.results;
			// for(var i=0; i< Mantenimiento.length ; i++ ){
			// 	var mantenimientos=Mantenimiento[i]; 
			// 	if(mantenimientos["Estado"] =="GNI"){
			// 		if( mantenimientos["DescMotivo"] == "" && mantenimientos["DescCausa"] == ""){
			// 			 mantenimientos["Estado"]=="GN";
			// 		}

			// 	}
			// }
			var oModel = new sap.ui.model.json.JSONModel();
			//Mantenimiento
			Mantenimiento.map(function (el) {
				el.Penalizacammesa = el.Penalizacammesa === "S";

				//el.Recierre = el.Recierre === "S";
				//console.log(el.DescDistrito);
				//console.log(el.Recierre);
				el.Faltarecierre = el.Faltarecierre === "S";
				el.Fallalat = el.Fallalat === "S";
				el.Regulado = el.Regulado === "S";
				el.Exclcalcindice = el.Exclcalcindice === "S";
				el.Realizomantenimiento = el.Realizomantenimiento === "S";
				//el.Extremoa = el.Extremoa;
				//el.Extremob = el.Extremob;
				el.IniciomttoFecha = el.Iniciomtto;
				el.IniciomttoHora = el.Iniciomtto;
				el.FinmttoFecha = el.Finmtto;
				el.FinmttoHora = el.Finmtto;
				//el.Estado = el.Estado;

				// el.Extremo1 = el.Extremo1;
				// el.Extremo1km = el.Extremo1km;
				// el.Extremo1x = el.Extremo1x;

				// el.Extremo2 = el.Extremo2;
				// el.Extremo2km = el.Extremo2km;
				// el.Extremo2x = el.Extremo2x;

			});

			oModel.setData({
				Mantenimiento: Mantenimiento
			});
			oModel.setSizeLimit(1000);
			this.getView().setModel(oModel, "Mantenimiento");
			var ee = this.getView().setModel(oModel, "Mantenimiento");
			//var filters = this.getFilters();
			//ar mama = this.getView().byId("oIndiceTable").getBinding("items").getCurrentContexts();
			//this.getView().getModel("Mantenimiento").setProperty("/Total", this.onSearch));

			//this.onSearch();
			//this.fechaInitCambio();
			this.countEvent();

		},
		onErrorCallback: function () { },

		fechaInicioCambio: function () {
			var dateFrom = new Date();
			dateFrom.setMonth(dateFrom.getMonth() - 1);
			var dateTo = new Date();
			this.getView().getModel("Filters").setProperty("/InicioNoveFrom", dateFrom);
			this.getView().getModel("Filters").setProperty("/InicioNoveTo", dateTo);
		},
		fechaInitCambio: function () {
			var filters = [];
			var dateFrom = new Date();
			dateFrom.setMonth(dateFrom.getMonth() - 1);
			var dateTo = new Date();

			filters.push(new sap.ui.model.Filter("InicioNove", sap.ui.model.FilterOperator.BT, dateFrom, dateTo));
			//this.getView().byId("oIndiceTable").getBinding("items").filter(filters);
			var tableLength = this.getView().byId("oIndiceTable").getBinding("items").filter(filters).iLength;
			this.getView().getModel("Mantenimiento").setProperty("/Total", tableLength);
			this.getView().getModel("Filters").setProperty("/InicioNoveFrom", dateFrom);
			this.getView().getModel("Filters").setProperty("/InicioNoveTo", dateTo);

		},
		countEvent: function () {
			//var oElement=sessionStorage.getItem('importante');
			var oElement = JSON.parse(sessionStorage.getItem("importante"));

			if (oElement == null) {
				this.onSearch();
				this.fechaInitCambio();

			} else {
				//this.onClearFilters();
				this.onSearch();
				sessionStorage.removeItem('importante');
			}

		},
		LoadTiposModel: function () {
			TiposService._getTipos(
				this.society,
				jQuery.proxy(this.onSuccessCallbackTipos, this),
				jQuery.proxy(this.onErrorCallback, this)
			);
		},
		LoadNovedadesModel: function () {
			Novedades._getNovedades(
				jQuery.proxy(this.onSuccessCallbackNovedades, this),
				jQuery.proxy(this.onErrorCallback, this)
			);
		},
		onSuccessCallbackTipos: function (data) {
			var TiposEquipos = data.results;
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setData({
				TiposEquipos: TiposEquipos
			});
			this.getView().setModel(oModel, "TiposEquipos");
		},
		onSuccessCallbackNovedades: function (data) {
			var Novs = data.results;
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setData({
				Novedades: Novs
			});
			this.getView().setModel(oModel, "Novedades");
		},

		LoadEquiposModel: function () {
			EquiposService._getEquipos(
				jQuery.proxy(this.onSuccessCallbackEquipos, this),
				jQuery.proxy(this.onErrorCallback, this)
			);
		},
		onSuccessCallbackEquipos: function (data) {
			var Equipos = data.results;
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setData({
				Equipos: Equipos
			});
			this.getView().setModel(oModel, "Equipos");

		},
		//Estaciones
		LoadUbicacionModel: function () {
			UbicacionesService._getUbicaciones(
				this.society,
				jQuery.proxy(this.onSuccessCallbackUbicacion, this),
				jQuery.proxy(this.onErrorCallback, this)
			);
		},
		onSuccessCallbackUbicacion: function (data) {
			var Estaciones = data.results;
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setData({
				Estaciones: Estaciones
			});
			oModel.setSizeLimit(99999);
			this.getView().setModel(oModel, "Estaciones");
		},
		onErrorCallback: function () { },

		onEditMant: function (oEvent) {

			var grupo;
			//Copiar objeto para que los cambios no tomen efecto si se cancela el dialogo
			var Mantenimiento = Object.assign({}, oEvent.getSource().getParent().getBindingContext("Mantenimiento").getObject());
			//var mantRe =Mantenimiento.Recierre;
			console.log(Mantenimiento)
			//console.log(mantRe);
			//Construi una funcion para recierre
			//this.enabledEmpresa(sessionStorage.getItem("empresa"));
			//Fix habilitar Motivo para Transener solamente
			this.enabledEmpresa(Mantenimiento.Empresa);
			this.selectIconTab(Mantenimiento.Recierre);

			OrdenesService.loadOrdenes(Mantenimiento.Empresa, Mantenimiento.Region);
			LicenciaService.loadList(Mantenimiento.Empresa, Mantenimiento.IdNovedad)
			this.setNavigationPropertiesData(Mantenimiento)
			if (Mantenimiento.Idcausa) {
				Mantenimiento.Idcausa = Mantenimiento.Idcausa + " - " + Mantenimiento.DescCausa;
			}

			if (Mantenimiento.Cantidadtorrescaidas > 0) {
				Mantenimiento.caidaEstructura = true
			}
			//Gotelli puso una magia.

			if (Mantenimiento.Motivomtto) {
				Mantenimiento.Motivomtto = Mantenimiento.Motivomtto + " - " + Mantenimiento.DescMotivo;
			}

			if (Mantenimiento.Idcausa) {
				Mantenimiento.Idcausa = Mantenimiento.Idcausa + " - " + Mantenimiento.DescCausa;
			}

			var descTipo = this.getTipoEquipo(Mantenimiento.CodTipo);
			if (descTipo.startsWith("L")) {
				if (Mantenimiento.GenIndisponibilidad) {
					this.dialog = this.getLinesUnavailabilityDialog();
					//Si tiene tipo de equipo, cargar los motivos
					if (Mantenimiento.CodTipo) {
						grupo = this.getGrupoFromTipo(Mantenimiento.CodTipo);

						this.LoadMotivosModel(grupo, "MotivosDialog", Mantenimiento.Motivomtto);
						//Si tiene motivo, cargar las causas
						if (Mantenimiento.Motivomtto) {
							this.LoadCausasModel(grupo, Mantenimiento.Motivomtto, "CausasDialog", Mantenimiento.Idcausa);

						}
					}

				} else {
					this.dialog = this.getLineFailureDialog();
					//this.LoadCausasModel();
				}
			} else {
				this.dialog = this.getTransformersDisconnectionDialog();
				//Si tiene tipo de equipo, cargar los motivos
				if (Mantenimiento.CodTipo) {
					grupo = this.getGrupoFromTipo(Mantenimiento.CodTipo);

					this.LoadMotivosModel(grupo, "MotivosDialog", Mantenimiento.Motivomtto);
					//Si tiene motivo, cargar las causas
					if (Mantenimiento.Motivomtto) {
						this.LoadCausasModel(grupo, Mantenimiento.Motivomtto, "CausasDialog", Mantenimiento.Idcausa);
					}

				}
			}

			if (Mantenimiento.Region) {
				this.loadDistritosModel(Mantenimiento.Region);
			}

			// var jsonModelExtremosSelect = new sap.ui.model.json.JSONModel();
			// jsonModelExtremosSelect.setData({
			// 	extremoASelected: "",
			// 	extremoBSelected: ""
			// });
			// var lala= this.getView().byId("lala");
			// console.log(lala);
			var i18nModel = this.getView().getModel("i18n");
			this.dialog.setModel(i18nModel, "i18n");

			//Begin FN
			// if (Mantenimiento.Realizomantenimiento == "S") {
			// 	Mantenimiento.Realizomantenimiento = true
			// };
			// if (Mantenimiento.Realizomantenimiento == "N") {
			// 	Mantenimiento.Realizomantenimiento = false
			// };
				if (Mantenimiento.Realizomantenimiento == "S") {
				Mantenimiento.Realizomantenimiento = true
			};
			if (Mantenimiento.Realizomantenimiento == "N") {
				Mantenimiento.Realizomantenimiento = false
			};
			
			
			if (Mantenimiento.Fallalat == "S") {
				Mantenimiento.Fallalat = true
			};
			if (Mantenimiento.Fallalat == "N") {
				Mantenimiento.Fallalat = false
			};
			if (Mantenimiento.Penalizacammesa == "S") {
				Mantenimiento.Penalizacammesa = true
			};
			if (Mantenimiento.Penalizacammesa == "N") {
				Mantenimiento.Penalizacammesa = false
			};
			if (Mantenimiento.Exclcalcindice == "S") {
				Mantenimiento.Exclcalcindice = true
			};
			if (Mantenimiento.Exclcalcindice == "N") {
				Mantenimiento.Exclcalcindice = false
			};
			if (Mantenimiento.Faltarecierre == "S") {
				Mantenimiento.Faltarecierre = true
			};
			if (Mantenimiento.Faltarecierre == "N") {
				Mantenimiento.Faltarecierre = false
			};
			if (Mantenimiento.Regulado == "S") {
				Mantenimiento.Regulado = true
			};
			if (Mantenimiento.Regulado == "N") {
				Mantenimiento.Regulado = false
			};


			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setData(Mantenimiento);
			this.dialog.setModel(oModel, "NewMant");

			//this.getEquipoEdit(Mantenimiento.Estacion, Mantenimiento.Equnr, oModel);
			/*var EquiposModel = this.getView().getModel("Equipos");
			this.dialog.setModel(EquiposModel, "Equipos");*/
			var RegionesModel = this.getView().getModel("Regiones");
			this.dialog.setModel(RegionesModel, "Regiones");
			//var MotivosModel = this.getModel("Motivos");
			this.dialog.setModel(this.getModel("MotivosDialog"), "Motivos");
			//var CausasModel = this.getModel("Causas");
			this.dialog.setModel(this.getModel("CausasDialog"), "Causas");
			var GruposModel = this.getModel("Grupos");
			this.dialog.setModel(GruposModel, "Grupos");
			var MotivosFalla = this.getModel("MotivosFalla");
			this.dialog.setModel(MotivosFalla, "MotivosFalla");
			var ExtremosModel = this.getModel("ExtremosModel");

			this.dialog.setModel(this.getModel("Distritos"), "Distritos");

			this.dialog.setModel(ExtremosModel, "ExtremosModel");

			this.dialog.open();

		},
		setNavigationPropertiesData: function (oSelectedNovedad) {

			if (oSelectedNovedad?.InformeCammesaSet?.results?.length) {
				let oInforme = oSelectedNovedad.InformeCammesaSet.results[0];

				oInforme.Autoriza = oInforme.Autoriza === "S";
				oInforme.InformaCammesa = oInforme.InformaCammesa === "S";

				ModelHelper.getModel("CammesaFormJsonModel").setData(oInforme);
			}


			if (oSelectedNovedad?.ComentariosSet?.results?.length > 0) {
				ModelHelper.getModel("CommentsFormJsonModel").setData(oSelectedNovedad.ComentariosSet.results[0]);
			}
			if (oSelectedNovedad?.ENSRegXNS_NAV?.results?.length > 0) {
				oSelectedNovedad.ENSRegXNS_NAV.results.map(function (element) {
					element.ENSRow = (element.Corte / 60) * element.Potencia;
				});
			}
			ModelHelper.getModel("NovedadesFormJsonModel").setData(oSelectedNovedad);
			ModelHelper.getModel("ConsequentListJsonModel").setData({
				Consequents: oSelectedNovedad.ConsecuentesSet.results
			});
			ModelHelper.getModel("PruebasListJsonModel").setData({
				Pruebas: oSelectedNovedad.PruebasXNS_nav.results
			});
			ModelHelper.getModel("SignalsListJsonModel").setData({
				Signals: oSelectedNovedad.SenialXNS_nav.results
			});
			ModelHelper.getModel("ENSListJsonModel").setData({
				ENSRegisters: oSelectedNovedad.ENSRegXNS_NAV.results
			});

			var consecuenteModel = ModelHelper.getModel("ConsecuentesFormJsonModel");
			var novedadesModel = ModelHelper.getModel("NovedadesFormJsonModel");
			consecuenteModel.setProperty("/Tplnr", novedadesModel.getProperty("/Tplnr"));
			consecuenteModel.setProperty("/InicioNove", novedadesModel.getProperty("/InicioNove"));
			consecuenteModel.setProperty("/EntIndis", novedadesModel.getProperty("/EntIndis"));
			var cammesaModel = ModelHelper.getModel("CammesaFormJsonModel");
			consecuenteModel.setProperty("/InformaCammesa", cammesaModel.getProperty("/InformaCammesa"));
			consecuenteModel.setProperty("/FechaHora", cammesaModel.getProperty("/FechaHora"));
			this.addConsecuente = true;
		},
		enabledEmpresa: function (e) {
			//this.getView().getModel("EnabledEmpresaModel").setProperty("/EnabledEmpresa", false);
			if (e == 300) {
				this.getView().getModel("EnabledEmpresaModel").setProperty("/EnabledEmpresa", false);
			} else {
				this.getView().getModel("EnabledEmpresaModel").setProperty("/EnabledEmpresa", true);
			}
		},

		getGrupoFromTipo: function (tipo) {
			//Obtener grupo de equipo para un tipo de equipo
			return this.getModel("TiposEquipos").getData().TiposEquipos.find(function (element) {
				return element.Tipo === tipo;
			}).Grupo;
		},

		crearDialogoBusy: function () {
			let oDialogoBusy = new sap.m.BusyDialog({
				title: "Actualizando datos...",
				text: "Espere un momento por favor",
				showCancelButton: false
			});
			return oDialogoBusy;
		},
		abrirDialogoBusy: function (data) {
			data.open();
		},
		cerrarDialogoBusy: function (data) {
			data.close();
		},

		onSaveChanges: async function () {

			var mantenimiento = this.dialog.getModel("NewMant").getData();
			var that = this;
			let oBusyDialog = that.crearDialogoBusy();
			that.abrirDialogoBusy(oBusyDialog);

			//delete nav properties
			delete (mantenimiento.__metadata);
			delete (mantenimiento.InformeCammesaSet);
			delete (mantenimiento.ComentariosSet);
			delete (mantenimiento.ConsecuentesSet);
			delete (mantenimiento.ENSRegXNS_NAV);
			delete (mantenimiento.PruebasXNS_nav);
			delete (mantenimiento.SenialXNS_nav);

			//borra algo, no se que es(seguramente son datos que usa en el formulario para que se vea mejor)
			delete (mantenimiento.IniciomttoHora);
			delete (mantenimiento.IniciomttoFecha);
			delete (mantenimiento.FinmttoFecha);
			delete (mantenimiento.FinmttoHora);
			// delete(mantenimiento.extremoA);
			// delete(mantenimiento.extremoB);

			//cambia true/false por S, N
			mantenimiento.Penalizacammesa = mantenimiento.Penalizacammesa ? "S" : "N";
			mantenimiento.Faltarecierre = mantenimiento.Faltarecierre ? "S" : "N";
			//mantenimiento.Recierre = mantenimiento.Recierre ? "S" : "N";
			mantenimiento.Faltarecierre = mantenimiento.Faltarecierre ? "S" : "N";
			mantenimiento.Fallalat = mantenimiento.Fallalat ? "S" : "N";
			mantenimiento.Regulado = mantenimiento.Regulado ? "S" : "N";
			mantenimiento.Exclcalcindice = mantenimiento.Exclcalcindice ? "S" : "N";
			mantenimiento.Realizomantenimiento = mantenimiento.Realizomantenimiento ? "S" : "N";
			// mantenimiento.Extremo1 = mantenimiento.Extremo1;
			// mantenimiento.Extremo1km = mantenimiento.Extremo1km;
			// mantenimiento.Extremo1x = mantenimiento.Extremo1x;

			// mantenimiento.Extremo2 = mantenimiento.Extremo2;
			// mantenimiento.Extremo2km = mantenimiento.Extremo2km;
			// mantenimiento.Extremo2x = mantenimiento.Extremo2x;

			if (this.society == 300) {
				if (mantenimiento.Distrito) {
					[mantenimiento.Distrito, mantenimiento.DescDistrito] = mantenimiento.Distrito.split(" - ");
				}
			}

			if (mantenimiento.Motivomtto) {
				[mantenimiento.Motivomtto, mantenimiento.DescMotivo] = mantenimiento.Motivomtto.split(" - ");
			}

			if (mantenimiento.Idcausa) {
				[mantenimiento.Idcausa, mantenimiento.DescCausa] = mantenimiento.Idcausa.split(" - ");
			}
			if (mantenimiento.Motivomtto != "" && mantenimiento.Idcausa != "") {
				mantenimiento.Estado = "GNI";
			} else {
				mantenimiento.Estado = "GN";
			}

			// NovedadesServices.updateNovedad(mantenimiento,
			// 	jQuery.proxy(this.msjConsulta, this, mantenimiento),
			// 	jQuery.proxy(this.onErrorCallback, this));
			//jQuery.proxy(this.onSuccessUpdateCallback, this),
			// jQuery.proxy(this.onErrorCallback, this));
			try {
				await NovedadesServices.updateNovedad(mantenimiento);
				that.cerrarDialogoBusy(oBusyDialog);
				that.msjConsulta(mantenimiento);
			} catch (err) { }

		},

		onSuccessUpdateCallback: function (data) {
			this.loadNovedadesModel();
			this.dialog.close();

		},

		selectIconTab: function (bSelected) {
			//var bSelected = oEvent.getParameter('selected');
			//if (bSelected == "undefined" || bSelected == false) {
			//setTimeout(function () {
			this.getView().getModel("NewMantVisibleA").setProperty("/visible", true);
			this.getView().getModel("NewMantVisibleB").setProperty("/visible", false);

			//}, 1000)

			//} else {
			if (bSelected) {
				this.getView().getModel("NewMantVisibleA").setProperty("/visible", false);
				this.getView().getModel("NewMantVisibleB").setProperty("/visible", true);

			} else {
				this.getView().getModel("NewMantVisibleA").setProperty("/visible", true);
				//
				// $("displayA").parent().css({
				// 	"display": "block"
				// });
				this.getView().getModel("NewMantVisibleB").setProperty("/visible", false);

			}
			//}

			//console.log(bSelected);

		},
		// extrM: function (evt) {
		// 	var src = evt.getSource();
		// 	var stand = src.getSelectedKey();

		// 	if (this.dialog && this.dialog.getModel("NewMant")) {
		// 		this.dialog.getModel("NewMant").getData().extremoB = null;
		// 	}
		// 	if (stand > 0) {
		// 		this.loadextrM(stand);
		// 	} else {
		// 		this.getModel("ExtremosModel").setData([]);
		// 	}
		// },
		// loadextrM: function (stand) {
		// 	var filters = [];
		// 	if (stand) {
		// 		filters.push(new sap.ui.model.Filter("Stand", sap.ui.model.FilterOperator.EQ, stand));
		// 	}
		// 	filters.push(new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, this.society));
		// 	oDataService.getSet("/ExtremosPropiedadesSet",
		// 		jQuery.proxy(this.onSuccessCallbackMotivos, this),
		// 		jQuery.proxy(this.onErrorCallback, this),
		// 		filters
		// 	);
		// },
		rloadd: function () {

			var newModel = new sap.ui.model.json.JSONModel({});
			this.getView().setModel(newModel, "NewNov");
			this.getView().setModel(new sap.ui.model.json.JSONModel({
				texto: "",
				visible: false
			}), "visibleModel");
			this.getModel("Motivos");
			this.getModel("Causas");
			this.getModel("Filters");
			this.getModel("ExtremosModel");

		},
		closeDialogD: async function (oEvent) {
			var element = oEvent.getSource();

			var className;
			var that = this;
			await that.onSearch();

			// while (element = element.getParent()) {
			// 	className = element.getMetadata().getName();
			// 	if (className === "sap.m.Dialog") {
			// 		setTimeout(function () {
			// 			element.close();
			// 		}, 2000);

			// 		return;
			// 	}
			// }

			while (element = element.getParent()) {
				className = element.getMetadata().getName();
				if (className === "sap.m.Dialog") {
					element.close();
					return;
				}
			}

		},

		msjConsulta: async function (mantenimiento) {

			var that = this;
			let oBusyDialog = that.crearDialogoBusy();
			let oTable = that.getView().byId("oIndiceTable");
			await that.loadNovedadesModel();

			// this.dialog.close();

			this.getView().getModel("visibleModel").setProperty("/visible", false);
			if (!mantenimiento) { //la sentencia que va aca
				this.getView().getModel("visibleModel").setProperty("/visible", false);
				this.getView().getModel("visibleModel").setProperty("/texto", "no se han guardado");
				this.aVerDialog();

			} else {

				this.getView().getModel("visibleModel").setProperty("/visible", true);

				this.getView().getModel("visibleModel").setProperty("/texto", "Se guardo correctamente los datos.");
				this.aVerDialog();

			}
			oTable.attachEvent("updateFinished", function () {

				that.cerrarDialogoBusy(oBusyDialog);
			});
			this.dialog.close();
			that.abrirDialogoBusy(oBusyDialog);

		},
		aVerDialog: function () {

			var oController = this;
			var element = true;
			//sessionStorage.setItem('importante',  element);
			sessionStorage.setItem('importante', JSON.stringify(element));

			this.dialogCa = new sap.m.Dialog({
				title: "Los datos seleccionados",
				content: [
					new sap.m.VBox({
						items: [
							new sap.m.HBox({
								items: [
									new sap.m.Text({
										text: "{visibleModel>/texto}",
										visible: "{visibleModel>/visible}"
										// text: "se han guardado correctamente"
									}).addStyleClass("margin-left")
								]
							}).addStyleClass("vamos"),
							new sap.m.HBox({
								items: [
									new sap.m.Button({
										text: "Cerrar",
										press: [oController.closeDialogDD, oController]
									})
								]
							}).addStyleClass("displayBtnClose margin-right")
						]
					})

				]
			});
			this.dialogCa.setModel(this.getView().getModel("visibleModel"), "visibleModel");
			this.dialogCa.open();
			// setTimeout(function () {
			// 	oController.onSearch();
			// }, 5000);
		},
		onSelectFilter: function () {
			var oController = this;

			if (!this.dialogAdditionalFilters) {
				var fragment = sap.ui.jsfragment(
					"transener.indiceMantenimiento.view.Forms.AdditionalSearch", this
				);

				this.dialogAdditionalFilters = new sap.m.Dialog({
					title: "{i18n>Busqueda}",
					content: fragment,
					buttons: [
						new sap.m.Button({
							icon: "sap-icon://decline",
							text: "{i18n>Cancelar}",
							press: function () {
								oController.dialogAdditionalFilters.close();
							}
						}),
						new sap.m.Button({
							icon: "sap-icon://document",
							text: "{i18n>Limpiar}",
							press: [oController.onClearFilters, oController]
						}),
						new sap.m.Button({
							icon: "sap-icon://search",
							text: "{i18n>Aplicar}",
							type: sap.m.ButtonType.Emphasized,
							press: function () {
								oController.onSearch();
								oController.dialogAdditionalFilters.close();
							}
						}).addStyleClass("right")
					]
				}).addStyleClass("CustomDialog");
				this.getView().addDependent(this.dialogAdditionalFilters);
			}
			this.dialogAdditionalFilters.open();
		},
		onSearch: async function () {
			var filters = this.getFilters();
			//this.loadNovedadesModel(filters);
			this.getView().byId("oIndiceTable").getBinding("items").filter(filters);
			var eee = this.getView().byId("oIndiceTable").getBinding("items").filter(filters).iLength;
			this.getView().getModel("Mantenimiento").setProperty("/Total", eee);

		},

		getFilters: function () {
			var filters = [];
			var data = this.getView().getModel("Filters").getData();
			if (data.onlyGNI) {
				filters.push(new sap.ui.model.Filter("Estado", sap.ui.model.FilterOperator.EQ, "GNI"));
			}
			if (data.indMant) {
				filters.push(new sap.ui.model.Filter("GenIndisponibilidad", sap.ui.model.FilterOperator.EQ, data.indMant));
			}
			if (data.Penalizacammesa) {
				filters.push(new sap.ui.model.Filter("Penalizacammesa", sap.ui.model.FilterOperator.EQ, data.Penalizacammesa));
			}
			if (data.Fallalat) {
				filters.push(new sap.ui.model.Filter("Fallalat", sap.ui.model.FilterOperator.EQ, data.Fallalat));
			}
			if (data.InicioNoveFrom && data.InicioNoveTo) {
				filters.push(new sap.ui.model.Filter("InicioNove", sap.ui.model.FilterOperator.BT, data.InicioNoveFrom, data.InicioNoveTo));
			} else {
				if (data.InicioNoveFrom) {
					filters.push(new sap.ui.model.Filter("InicioNove", sap.ui.model.FilterOperator.GE, data.InicioNoveFrom));
				}

				if (data.InicioNoveTo) {
					filters.push(new sap.ui.model.Filter("InicioNove", sap.ui.model.FilterOperator.LE, data.InicioNoveTo));
				}
			}
			if (data.IniciomttoFrom && data.IniciomttoTo) {
				filters.push(new sap.ui.model.Filter("EntIndis", sap.ui.model.FilterOperator.BT, data.IniciomttoFrom, data.IniciomttoTo));
			} else {
				if (data.IniciomttoFrom) {
					filters.push(new sap.ui.model.Filter("EntIndis", sap.ui.model.FilterOperator.GE, data.IniciomttoFrom));
				}
				if (data.IniciomttoTo) {
					filters.push(new sap.ui.model.Filter("EntIndis", sap.ui.model.FilterOperator.LE, data.IniciomttoTo));
				}

			}
			if (data.FinmttoFrom && data.FinmttoTo) {
				filters.push(new sap.ui.model.Filter("EntDispo", sap.ui.model.FilterOperator.BT, data.FinmttoFrom, data.FinmttoTo));
			} else {
				if (data.FinmttoFrom) {
					data.FinmttoFrom.setHours(23, 59, 59);
					filters.push(new sap.ui.model.Filter("EntDispo", sap.ui.model.FilterOperator.GE, data.FinmttoFrom));
				}
				if (data.FinmttoTo) {
					data.FinmttoTo.setHours(23, 59, 59);
					filters.push(new sap.ui.model.Filter("EntDispo", sap.ui.model.FilterOperator.LE, data.FinmttoTo));
				}

			}

			//if (data.Finmtto) {
			//Incluir la hora 23:59:59 para que incluir el dia
			//data.Finmtto.setHours(23, 59, 59);
			//filters.push(new sap.ui.model.Filter("EntDispo", sap.ui.model.FilterOperator.LE, data.Finmtto));
			//}

			if (data.Causamtto) {
				filters.push(new sap.ui.model.Filter("Idcausa", sap.ui.model.FilterOperator.EQ, data.Causamtto));
			}
			//comentario de comentario
			if (data.Motivomtto) {
				filters.push(new sap.ui.model.Filter("Motivomtto", sap.ui.model.FilterOperator.EQ, data.Motivomtto));
			}

			if (data.GrEquipo) {
				this.getFilterTipoEquipo(data.GrEquipo, filters);
			}

			//Filtros adicionales
			if (data.TEquipo) {
				filters.push(new sap.ui.model.Filter("CodTipo", sap.ui.model.FilterOperator.EQ, data.TEquipo));
			}
			if (data.Equipo) {
				filters.push(new sap.ui.model.Filter("Equnr", sap.ui.model.FilterOperator.Contains, data.Equipo));
			}
			if (data.Region) {
				filters.push(new sap.ui.model.Filter("Region", sap.ui.model.FilterOperator.Contains, data.Region));
			}
			if (data.Observ) {
				filters.push(new sap.ui.model.Filter("Observ", sap.ui.model.FilterOperator.Contains, data.Observ));
			}
			if (data.Regulado) {
				filters.push(new sap.ui.model.Filter("Regulado", sap.ui.model.FilterOperator.EQ, data.Regulado));
			}
			if (data.Medidas) {
				filters.push(new sap.ui.model.Filter("Medidas", sap.ui.model.FilterOperator.Contains, data.Medidas));
			}
			if (data.CodNovedad) {
				filters.push(new sap.ui.model.Filter("CodNovedad", sap.ui.model.FilterOperator.EQ, data.CodNovedad));
			}
			if (data.Recierre) {
				filters.push(new sap.ui.model.Filter("Recierre", sap.ui.model.FilterOperator.EQ, data.Recierre));
			}
			if (data.Forzada) {
				filters.push(this.getFilterForzada());
			}
			//console.log(filters);
			var andFilter = new sap.ui.model.Filter({
				filters: filters,
				and: true
			});
			//this.exportToExcel(andFilter);
			return [andFilter];
		},

		getFilterTipoEquipo: function (grupo, filters) {
			var aFilterGrupos = [];

			this.getView().getModel("TiposEquipos").getData().TiposEquipos.forEach(function (element) {
				if (element.Grupo === grupo)
					aFilterGrupos.push(new sap.ui.model.Filter("CodTipo", sap.ui.model.FilterOperator.EQ, element.Tipo));
			});

			filters.push(new sap.ui.model.Filter({
				filters: aFilterGrupos,
				and: false
			}));
		},

		getFilterForzada: function () {
			//Filtros:
			return new sap.ui.model.Filter({
				filters: [
					//Filtros relacionados por OR
					new sap.ui.model.Filter({
						filters: this.getFiltersNovedadMotivo("P", "01"),
						and: true
					}),
					new sap.ui.model.Filter({
						filters: this.getFiltersNovedadMotivo("P", "18"),
						and: true
					}),
					new sap.ui.model.Filter({
						filters: this.getFiltersNovedadMotivo("D", "07"),
						and: true
					}),
					new sap.ui.model.Filter({
						filters: this.getFiltersNovedadMotivo("D", "19"),
						and: true
					})
				],
				and: false
			});
		},

		getFiltersNovedadMotivo: function (novedad, motivo) {
			var aFilter = [];
			aFilter.push(new sap.ui.model.Filter("CodNovedad", sap.ui.model.FilterOperator.EQ, novedad));
			aFilter.push(new sap.ui.model.Filter("CodMotivo", sap.ui.model.FilterOperator.EQ, motivo));
			return aFilter;
		},

		formatDate: function (date) {
			var dateFormat = sap.ui.core.format.DateFormat.getDateTimeInstance({
				pattern: "dd/MM/yyyy"
			});
			if (!date) {
				return null;
			}
			return dateFormat.format(date);
		},
		formatDateTime: function (date) {
			var dateFormat = sap.ui.core.format.DateFormat.getDateTimeInstance({
				pattern: "dd/MM/yyyy HH:mm"
			});
			if (!date) {
				return null;
			}
			return dateFormat.format(date);
		},
		formatTime: function (date) {
			var dateFormat = sap.ui.core.format.DateFormat.getDateTimeInstance({
				pattern: "HH:mm"
			});
			if (!date) {
				return null;
			}
			return dateFormat.format(date);
		},
		getEquipo: function (iD) {
			/*var Equipos = this.getView().getModel("Equipos").getData().Equipos;
			for (var row in Equipos) {
				if (Equipos[row].CodigoEquipo === iD) {
					return Equipos[row].DescEquipo;
				}
			}*/
			return iD;
		},
		getTipoEquipo: function (iD) {
			var Novs = this.getView().getModel("TiposEquipos").getData().TiposEquipos;
			for (var row in Novs) {
				if (Novs[row].CodigoTipo === iD) {
					return Novs[row].DescTipo;

				}
			}
			return iD;
		},
		getNovedad: function (el, array) {
			for (var row in array) {
				if (array[row].CodigoNovedad === el) {
					return array[row].DescNovedad;
				}
			}
			return el;
		},
		getRegion: function (el, array) {
			for (var row in array) {
				if (array[row].Werks === el) {
					return array[row].Name1;
				}
			}
			return el;
		},

		splitId: function (text) {
			return text.split(" - ")[0];
		},

		updateFinMtto: function (oEvent) {
			if (!oEvent.getParameter("valid")) {
				return;
			}
			var source = oEvent.getSource();
			var date = source.getDateValue();
			var oldDate = this.dialog.getModel("NewMant").getProperty("/Finmtto");
			var newDate = oldDate;
			if (!oldDate) {
				oldDate = date;
			}
			if (source.getMetadata().getName() === "sap.m.DatePicker") {
				newDate = new Date(date.getFullYear(),
					date.getMonth(),
					date.getDate(),
					oldDate.getHours(),
					oldDate.getMinutes(),
					oldDate.getMilliseconds());
			} else {
				newDate = new Date(oldDate.getFullYear(),
					oldDate.getMonth(),
					oldDate.getDate(),
					date.getHours(),
					date.getMinutes(),
					date.getMilliseconds());
			}
			this.dialog.getModel("NewMant").setProperty("/Finmtto", newDate);
		},
		updateInicioMtto: function (oEvent) {
			if (!oEvent.getParameter("valid")) {
				return;
			}
			var source = oEvent.getSource();
			var date = source.getDateValue();
			var oldDate = this.dialog.getModel("NewMant").getProperty("/Iniciomtto");
			var newDate = oldDate;
			if (!oldDate) {
				oldDate = date;
			}
			if (source.getMetadata().getName() === "sap.m.DatePicker") {
				newDate = new Date(date.getFullYear(),
					date.getMonth(),
					date.getDate(),
					oldDate.getHours(),
					oldDate.getMinutes(),
					oldDate.getMilliseconds());
			} else {
				newDate = new Date(oldDate.getFullYear(),
					oldDate.getMonth(),
					oldDate.getDate(),
					date.getHours(),
					date.getMinutes(),
					date.getMilliseconds());
			}
			this.dialog.getModel("NewMant").setProperty("/Iniciomtto", newDate);
		},
		getDiffTime: function (date1, date2) {
			if (!date1 || !date2) {
				return "";
			}
			var hours;
			var minutes;
			var secs = (date1.getTime() - date2.getTime()) / 1000;
			//hack solo en tests
			if (secs < 0) {
				secs *= -1;
			}
			if (secs > 60) {
				minutes = Math.floor(secs / 60);
				secs = secs % 60;
				if (minutes > 60) {
					hours = Math.floor(minutes / 60);
					minutes = minutes % 60;
				}
			}
			var message = "";
			if (hours) {
				message += hours + "h ";
			}
			if (minutes) {
				message += minutes + "m ";
			}
			if (secs) {
				message += secs + "s ";
			}
			return message;
		},

		getDiffTimeDecimal: function (date1, date2) {
			if (!date1 || !date2) {
				return "";
			}
			var hours;
			var secs = (date1.getTime() - date2.getTime()) / 1000;
			if (secs < 0) {
				secs *= -1;
			}
			var minutes = secs / 60;
			var hours = minutes / 60;
			return hours;
		},

		getModel: function (name) {
			var oModel = this.getView().getModel(name);
			if (!oModel) {
				oModel = new sap.ui.model.json.JSONModel();
				this.getView().setModel(oModel, name);
			}
			return oModel;
		},
		openFiles: function () {

		},

		filterMotivoChanged: function (evt) {
			var src = evt.getSource();
			var idMotivo = src.getSelectedKey();
			var idGrupoEquipo = this.getView().getModel("Filters").getData().GrEquipo;

			// if (this.dialog && this.dialog.getModel("NewMant")) {
			// 	this.dialog.getModel("NewMant").getData().Idcausa = null;
			// }
			if (idMotivo > 0) {
				this.LoadCausasModel(idGrupoEquipo, idMotivo, "Causas");
			} else {
				this.getModel("Causas").setData([]);
			}
		},

		motivoChanged: function (evt) {
			var src = evt.getSource();
			var idMotivo = src.getSelectedKey();
			var data = this.dialog.getModel("NewMant").getData();
			data.Idcausa = "";

			if (idMotivo != " - Seleccione Motivo") {
				this.LoadCausasModel(this.getGrupoFromTipo(data.CodTipo), idMotivo, "CausasDialog");
				//console.log(data);
			} else {
				this.dialog.getModel("Causas").setData([]);
			}
		},

		regionChanged: function (evt) {
			var src = evt.getSource();
			var idRegion = src.getSelectedKey();
			var data = this.dialog.getModel("NewMant").getData();
			data.Distrito = "";

			if (idRegion > 0) {
				this.loadDistritosModel(idRegion);
			} else {
				this.dialog.getModel("Causas").setData([]);
			}
		},

		loadDistritosModel: function (idRegion) {
			if (!idRegion) {
				return this.onSuccessCallbackDistrito({
					results: []
				});
			}
			var filters = [];
			filters.push(new sap.ui.model.Filter("Region", sap.ui.model.FilterOperator.EQ, idRegion));
			DistritoService.get(
				jQuery.proxy(this.onSuccessCallbackDistrito, this),
				jQuery.proxy(this.onErrorCallback, this),
				filters
			);
		},

		onSuccessCallbackDistrito: function (data) {
			var Distritos = data.results;
			var oModel = this.getModel("Distritos");
			oModel.setData({
				Distritos: Distritos
			});
		},

		grupoEquipoChanged: function (evt) {
			var src = evt.getSource();
			var idGrupo = src.getSelectedKey();

			if (this.dialog && this.dialog.getModel("NewMant")) {
				this.dialog.getModel("NewMant").getData().Motivomtto = null;
			}

			if (idGrupo) {
				this.LoadMotivosModel(idGrupo, "Motivos");
				this.getModel("Causas").setData([]);
			} else {
				this.getModel("Motivos").setData([]);
				this.getModel("Causas").setData([]);
			}
		},

		// grupoChanged: function (evt) {
		// 	var src = evt.getSource();
		// 	var idGrupo = src.getSelectedKey();

		// 	//Grupo de equipo seleccionado
		// 	//var idGrupoEquipo = this.getView().getModel("Filters").getData().GrEquipo;

		// 	if (this.dialog && this.dialog.getModel("NewMant")) {
		// 		this.dialog.getModel("NewMant").getData().Motivomtto = null;
		// 	}
		// 	if (idGrupo > 0) {
		// 		this.LoadMotivosModel(idGrupo);
		// 		this.getModel("Causas").setData([]);
		// 	} else {
		// 		this.getModel("Motivos").setData([]);
		// 		this.getModel("Causas").setData([]);
		// 	}
		// },

		// getFragment: function (tableID, fragmentPath, tabID, that) {
		// 	var oView = that.getView();
		// 	var oTable = oView.byId(tableID);
		// 	if (!oTable) {
		// 		oTable = sap.ui.xmlfragment(oView.getId(), fragmentPath, that);
		// 		oView.addDependent(oTable);
		// 	}
		// 	that.getView().byId(tabID).addContent(oTable);
		// },
		getLinePrueba: function (emp) {
			if (emp == "300") {
				this.getView().getModel("visibleColumn").setProperty("/visible", true);
				this.getView().getModel("visibleColumnFa").setProperty("/visible", false);

			} else {
				this.getView().getModel("visibleColumn").setProperty("/visible", false);
				this.getView().getModel("visibleColumnFa").setProperty("/visible", true);
			}

		},

		getEquipoEdit: function (Estacion, EquipoCode, model) {
			EquiposService._getEquipos(Estacion, function (data) {
				var res = data.results;
				for (var i = 0; i < res.length; i++) {
					if (res[i].CodigoEquipo == EquipoCode) {
						model.setProperty("/EquipoDescripcion", res[i].DescEquipo);
						return;
					}
				}

			});
		},

		SearchNovedad: function (oEvt) {
			var filters = [];
			var IdNovedad = oEvt.getSource().getValue();
			if (IdNovedad) {
				filters.push(new sap.ui.model.Filter("IdNovedad", sap.ui.model.FilterOperator.Contains, IdNovedad));
			}
			this.getView().byId("oIndiceTable").getBinding("items").filter(filters);
		},
		onClearFilters: function () {
			this.getView().getModel("Filters").setData({});

		},
		// onSaveChanges: function () {
		// 	var mantenimiento = this.dialog.getModel("NewMant").getData();
		//        	NovedadesServices.updateNovedad(mantenimiento,

		// 		jQuery.proxy(this.onSuccessUpdateCallback, this),
		// 		jQuery.proxy(this.onErrorCallback, this));
		// },
		// LoadExcel:function(){
		// 	NovedadesServices.updateNovedad(
		// 	jQuery.proxy(this.exportToExcel, this),
		// 	jQuery.proxy(this.onErrorCallback, this));
		// },

		//F4 ayuda
		loadPropiedadesExtremos: function () {

			//var empresa = this.EmpresaURL;
			//ExtremosServices.LoadExtremos(empresa,
			var filters = [];
			filters.push(new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, this.society));
			oDataService.getSet(
				"/ExtremosPropiedadesSet",
				jQuery.proxy(this.onSuccessExtremos, this),
				jQuery.proxy(this.onErrorExtremos, this)
			);
		},
		extEze: function (ExtremosModel, that) {
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setData({
				ExtremosModel: ExtremosModel
			});
			that.getView().setModel(oModel, "ExtremosModel");
		},

		onSuccessExtremos: function (data) {
			var oExtremosModel = data.results;
			var ExtremosModel = [];
			for (var i = 0; i < oExtremosModel.length; i++) {
				var aExt = oExtremosModel[i];
				if (aExt["Ktext"].substring(0, 3) == "ET ") {
					ExtremosModel.push(aExt);
					var that = this;
					this.extEze(ExtremosModel, that);
				}
			}

		},

		onErrorExtremos: function () { },

		exportToExcel: function (data) {
			//no me gusta hacer esto, pero es para salir del paso.
			var contexts = this.getView().byId("oIndiceTable").getBinding("items").getCurrentContexts();

			var mant = contexts.map(function (el) {
				return el.getObject();
			});

			//var mant = this.getView().getModel("Mantenimiento").getData().Mantenimiento;
			var csv = [];
			var header = ["N° Nov.", "Equipo", "T. Nov.", "Fecha ", "Estado", "Falla en Linea", "Indisp.", "Inicio In", "Fin Indisp",
				"Distrito", "Region", "Penaliza",
				"Motivo", "Causa", "Motivo de Falla", "Observ", "Medidas Adoptadas"
			];
			csv.push(header.join(";"));
			var that = this;
			//csv.push("\n");

			for (var i = 0; i < mant.length; i++) {
				var oMant = mant[i];
				//var that=this;
				var cContent = [];
				cContent.push(oMant["IdNovedad"]);
				cContent.push(oMant["Equnr"]);
				cContent.push(oMant["CodNovedad"]);
				if (oMant["InicioNove"]) {
					var ee = that.formatDateTime(oMant["InicioNove"]);
					cContent.push(ee);
				}
				//cContent.push(oMant["InicioNove"]);

				cContent.push(oMant["Estado"]);
				cContent.push(oMant["Fallalat"]);
				cContent.push(oMant["GenIndisponibilidad"]);
				//cContent.push(oMant["EntIndis"]);
				if (oMant["EntIndis"]) {
					var ea = that.formatDateTime(oMant["EntIndis"]);
					cContent.push(ea);
				} else {
					cContent.push("");
				}
				//cContent.push(oMant["EntDispo"]);
				if (oMant["EntDispo"]) {
					var eo = that.formatDateTime(oMant["EntDispo"]);
					cContent.push(eo);
				} else {
					cContent.push("");
				}

				cContent.push(oMant["DescDistrito"]);
				cContent.push(that.formatRegion(oMant["Region"]));
				cContent.push(that.formatPenalizaCammesa(oMant["Penalizacammesa"]));

				cContent.push(oMant["DescMotivo"]);
				cContent.push(oMant["DescCausa"]);
				cContent.push(oMant["Motivofalla"]);
				//console.log(oMant["Motivofalla"]);
				cContent.push(oMant["Observ"]);
				cContent.push(oMant["Medidas"]);

				//csv.push('\n');
				if (oMant["CodNovedad"] != "C") {
					csv.push(cContent.join(";"));
				}

				//console.log(csv);
				//console.log(cContent);

			}
			//csv.push(cContent.join(";"));
			//console.log(csv);
			var csvContent = csv.join("\n");
			/*csv.forEach(function (row) {
				// let row =rowArray.join(" ");
				//csvContent += row;
			});*/
			var blob = new Blob(['\ufeff' + csvContent], {
				type: 'text/csv;charset=utf-8;'
			});
			var encodedUri = encodeURI(csv);
			var link = document.createElement("a");
			link.setAttribute("target", "_blank");
			var url = URL.createObjectURL(blob);
			link.setAttribute("href", url);
			link.setAttribute("download", "indices-mantenimiento.xls");

			document.body.appendChild(link); // Required for FF
			link.click();

			//console.log('aca estan los items ');

		},

		formatRegion: function (regCode) {
			switch (regCode) {
				case "103":
					return "Norte";
				case "102":
					return "Reg. Centro Este";
				case "104":
					return "Sur";
				case "113":
					return "Norte";
				case "114":
					return "Sur";
			}
		},

		siteUrl: function () {
			var FragItems = this.dialog.getModel("NewMant").getData();
			var url = FragItems.Url;
			this.ValidUrl(url);
		},
		ValidUrl: function (url) {
			var regex = /(http|https):\/\/(\w+:{0,1}\w*)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%!\-\/]))?/;
			if (!regex.test(url)) {
				this.validateProblemUrl();
				return null;

			} else {
				window.open(url, '_blank');
			}
		},
		validateProblemUrl: function () {
			var oController = this;
			if (!this.dialogCa) {
				this.dialogCa = new sap.m.Dialog({
					title: "URL",
					content: [
						new sap.m.VBox({
							items: [
								new sap.m.HBox({
									items: [
										new sap.m.Text({
											text: "Quizas no has agregado https:// or  http://"
										}).addStyleClass("margin-right-e")
									]
								}).addStyleClass("vamos"),
								new sap.m.HBox({
									items: [
										new sap.m.Button({
											text: "Cerrar",
											press: [oController.closeDialogD, oController]
										})
									]
								}).addStyleClass("displayBtnClose margin-right-e")
							]
						})

					]
				});
			}

			this.dialogCa.open();
		},
		closeDialogDD: function (oEvent) {
			this.dialogCa.close();

		},

		formatPenalizaCammesa: function (penalidad) {
			return penalidad ? "Si" : "No";
		},
		formatCheck: function (check) {
			if (check == "S") {
				check = true
			};
			if (check == "N") {
				check = false
			};
			return check;
		},
		capturaCheck: function (oEvent) {
			if (check == "S") {
				check = true
			};
			if (check == "N") {
				check = false
			};

			this.getModel("NewMant").setProperty(oEvent.getSource().mBindingInfos.selected.binding.sPath, check);

		},
		onMtoCheckSelected: function (oEvent) {
			if (!this.SelectedArray) {
				this.SelectedArray = [];
			}
			var oButton = this.getView().byId("saveButton");

			var oCheckBox = oEvent.getSource();
			var bSelected = oCheckBox.getSelected();

			// Obtener el contexto de la fila asociada al checkbox
			var oContext = oCheckBox.getBindingContext("Mantenimiento");
			var sIdNovedad = oContext.getProperty("IdNovedad");
			var sEmpresa = oContext.getProperty("Empresa")

			if (!this.SelectedArray) {
				this.SelectedArray = [];
			}

			oButton.setVisible(this.SelectedArray.length > 0);

			var oExistingItem = this.SelectedArray.find(function (item) {
				return item.IdNovedad === sIdNovedad;
			});

			if (oExistingItem) {

				oExistingItem.Realizomantenimiento = bSelected ? "S" : "N";
			} else {

				this.SelectedArray.push({
					IdNovedad: sIdNovedad,
					Realizomantenimiento: bSelected ? "S" : "N",
					Empresa: sEmpresa
				});
			}
			oButton.setVisible(this.SelectedArray.length > 0);
		
		
		},
		
		onSave: async function () {
			try {

				var oModel = ModelHelper.getModel('Mantenimiento');

				await Promise.all(this.SelectedArray.map(item => {
					return NovedadesServices.updateNovedad(item);
				}));


				console.log("Actualización exitosa:", this.SelectedArray);
				this.msjConsulta(this.SelectedArray);


				var oButton = this.getView().byId("saveButton");
				oButton.setVisible(false);
				this.SelectedArray = [];
				oModel.refresh(true);
				oModel.updateBindings();
			} catch (error) {

				console.error("Error al actualizar:", error);
				sap.m.MessageBox.error("Hubo un problema al guardar los datos.");
			}

		},

	});
});