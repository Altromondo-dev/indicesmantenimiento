sap.ui.jsview("transener.indiceMantenimiento.view.Main", {

	getControllerName: function () {
		return "transener.indiceMantenimiento.controller.Main";
	},

	createContent: function (oController) {
		var oPage = new sap.m.Page({
			showHeader: false,
			backgroundDesign: sap.m.PageBackgroundDesign.Solid,
			footer: new sap.m.Bar({
				contentRight: [
					new sap.m.Button({
						id: oController.createId("saveButton"),
						icon: "sap-icon://save",
						visible: false,
						type: sap.m.ButtonType.Emphasized,
						text: "{i18n>Guardar}",
						press: [oController.onSave, oController]
					}).addStyleClass("sapUiTinyMarginEnd"),
					new sap.m.Button({
						icon: "sap-icon://customize",
						type: sap.m.ButtonType.Emphasized,
						text: "{i18n>Parameters}",
						press: [oController.onParameters, oController]
					}).addStyleClass("sapUiTinyMarginEnd"),
					new sap.m.Button({
						icon: "sap-icon://download",
						type: sap.m.ButtonType.Emphasized,
						text: "{i18n>ExportExcel}",
						press: [oController.exportToExcel, oController]
					}).addStyleClass("sapUiTinyMarginEnd"),
					new sap.m.Text({
						text:"V{version>/version}"
					})
					/*new sap.m.Button({
						icon: "sap-icon://documents",
						type: sap.m.ButtonType.Emphasized,
						text: "{i18n>Reports}",
					})*/
				]
			})
		});
		var oContent = new sap.m.VBox({
			items: [
				new sap.m.Title({
					text: "{i18n>appTitle}",
					titleStyle: sap.ui.core.TitleLevel.H3,
					level: sap.ui.core.TitleLevel.H3
				}).addStyleClass("textBlue"),
				new sap.m.Panel({
					expandable: true,
					expanded: true,
					headerToolbar: new sap.m.Toolbar({
						content: [
							new sap.ui.core.Icon({
								src: "sap-icon://filter"
							}).addStyleClass("textBlue"),
							new sap.m.Title({
								titleStyle: sap.ui.core.TitleLevel.H5,
								level: sap.ui.core.TitleLevel.H5,
								text: "{i18n>filtrarN}"
							}).addStyleClass("textBlue")
						]
					}),
					content: [
						new sap.ui.layout.form.Form({
							editable: true,
							layout: new sap.ui.layout.form.ResponsiveGridLayout(),
							formContainers: [
								new sap.ui.layout.form.FormContainer({
									formElements: [
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "{i18n>OnlyGNI}",
												layoutData: new sap.ui.layout.GridData({
													span: "L4 M4 S8"
												})
											}),
											fields: [
												new sap.m.CheckBox({
													layoutData: new sap.ui.layout.GridData({
														span: "L2 M2 S4"
													}),
													selected: "{Filters>/onlyGNI}"
												})
											]
										}),
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "{i18n>indMant}",
												layoutData: new sap.ui.layout.GridData({
													span: "L4 M4 S8"
												})
											}),
											fields: [
												new sap.m.CheckBox({
													layoutData: new sap.ui.layout.GridData({
														span: "L2 M2 S4"
													}),
													selected: "{Filters>/indMant}"
												})
											]
										}),
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "{i18n>FallaEnLinea}",
												layoutData: new sap.ui.layout.GridData({
													span: "L4 M4 S8"
												})
											}),
											fields: [
												new sap.m.CheckBox({
													layoutData: new sap.ui.layout.GridData({
														span: "L2 M2 S4"
													}),
													selected: "{Filters>/Fallalat}"
												})
											]
										}),
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "{i18n>penaCammesa}",
												layoutData: new sap.ui.layout.GridData({
													span: "L4 M4 S8"
												})
											}),
											fields: [
												new sap.m.CheckBox({
													layoutData: new sap.ui.layout.GridData({
														span: "L2 M2 S4"
													}),
													selected: "{Filters>/Penalizacammesa}"
												})
											]
										}),
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "{i18n>Fecha Desde}",
												layoutData: new sap.ui.layout.GridData({
													span: "L3 M3 S4"
												})
											}),
											fields: [
												new sap.m.DatePicker({
													displayFormat: "dd/MM/yyyy",
													layoutData: new sap.ui.layout.GridData({
														span: "L3 M3 S8"
													}),
													dateValue: "{Filters>/InicioNoveFrom}"
												})
											]
										}),
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "{i18n>Fecha Hasta}",
												layoutData: new sap.ui.layout.GridData({
													span: "L3 M3 S4"
												})
											}),
											fields: [
												new sap.m.DatePicker({
													displayFormat: "dd/MM/yyyy",
													layoutData: new sap.ui.layout.GridData({
														span: "L3 M3 S4"
													}),
													dateValue: "{Filters>/InicioNoveTo}"
												})
											]
										}),
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "{i18n>InicioIndisp}",
												layoutData: new sap.ui.layout.GridData({
													span: "L3 M3 S4"
												})
											}),
											fields: [
												new sap.m.DatePicker({
													displayFormat: "dd/MM/yyyy",
													layoutData: new sap.ui.layout.GridData({
														span: "L3 M3 S4"
													}),
													dateValue: "{Filters>/IniciomttoFrom}"
												})
											]
										}),

										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "Hasta Inicio Indisp",
												layoutData: new sap.ui.layout.GridData({
													span: "L3 M3 S4"
												})
											}),
											fields: [
												new sap.m.DatePicker({
													displayFormat: "dd/MM/yyyy",
													layoutData: new sap.ui.layout.GridData({
														span: "L3 M3 S4"
													}),
													dateValue: "{Filters>/IniciomttoTo}"
												})
											]
										}),
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "Fin indis.",
												layoutData: new sap.ui.layout.GridData({
													span: "L3 M3 S4"
												})
											}),
											fields: [
												new sap.m.DatePicker({
													displayFormat: "dd/MM/yyyy",
													layoutData: new sap.ui.layout.GridData({
														span: "L3 M3 S4"
													}),
													dateValue: "{Filters>/FinmttoFrom}"
												})
											]
										}),
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: " Hasta Fin indis.",
												layoutData: new sap.ui.layout.GridData({
													span: "L3 M3 S4"
												})
											}),
											fields: [
												new sap.m.DatePicker({
													displayFormat: "dd/MM/yyyy",
													layoutData: new sap.ui.layout.GridData({
														span: "L3 M3 S4"
													}),
													dateValue: "{Filters>/FinmttoTo}"
												})
											]
										}),
									]
								}),
								//cambios
								oController.pruebaFrag,
								new sap.ui.layout.form.FormContainer({
									formElements: [
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "{i18n>GroupEquip}",
												layoutData: new sap.ui.layout.GridData({
													span: "L6 M6 S12"
												})
											}),
											fields: [
												new sap.m.ComboBox({
													layoutData: new sap.ui.layout.GridData({
														span: "L6 M6 S12"
													}),
													items: {
														path: "GruposEquipos>/Grupos",
														template: new sap.ui.core.Item({
															key: "{GruposEquipos>Idgrupo}",
															text: "{GruposEquipos>Descrip}"
														})
													},
													selectedKey: "{Filters>/GrEquipo}",
													change: [oController.grupoEquipoChanged, oController],
													placeholder: "{i18n>GroupEquip}"
												})
											]
										}),
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "{i18n>Motivo}",
												layoutData: new sap.ui.layout.GridData({
													span: "L6 M6 S12"
												})
											}),
											fields: [
												new sap.m.ComboBox({
													layoutData: new sap.ui.layout.GridData({
														span: "L6 M6 S12"
													}),
													items: {
														path: "Motivos>/Motivos",
														template: new sap.ui.core.Item({
															key: "{Motivos>Idmotivo}",
															text: "{Motivos>Descrip}"
														})
													},
													selectedKey: "{Filters>/Motivomtto}",
													change: [oController.filterMotivoChanged, oController],
													placeholder: "{i18n>Motivo}"
												})
											]
										}),
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "{i18n>Causa}",
												layoutData: new sap.ui.layout.GridData({
													span: "L6 M6 S12"
												})
											}),
											fields: [
												new sap.m.ComboBox({
													items: {
														path: "Causas>/Causas",
														template: new sap.ui.core.Item({
															key: "{Causas>Idcausa}",
															text: "{Causas>Descrip}"
														})
													},
													selectedKey: "{Filters>/Causamtto}",
													placeholder: "{i18n>Causa}"
												})
											]
										})
									]
								})
							]
						}).addStyleClass("lalaPrueba"),
						new sap.ui.core.HTML({
							content: "<hr/>"
						}),
						new sap.m.Button({
							icon: "sap-icon://add-filter",
							text: "{i18n>FilterA}",
							press: [oController.onSelectFilter, oController]
						}).addStyleClass("sapUiTinyMarginEnd"),
						new sap.m.Button({
							icon: "sap-icon://document",
							text: "{i18n>Limpiar}",
							press: [oController.onClearFilters, oController]
						}),
						new sap.m.Button({
							icon: "sap-icon://search",
							text: "{i18n>Aplicar}",
							type: sap.m.ButtonType.Emphasized,
							press: [oController.onSearch, oController]
						}).addStyleClass("right")
					]
				}).addStyleClass("customPanel"),
				//Prueba
				// oController._tableFrag,
				//
				new sap.m.HBox({
					alignContent: sap.m.FlexAlignContent.Center,
					width: "auto",
					items: [
						new sap.m.HBox({
							alignItems: sap.m.FlexAlignItems.Center,
							width: "50%",
							items: [
								new sap.m.Text({
									text: "{Mantenimiento>/Total}"
								}).addStyleClass("sapUiTinyMarginEnd"),
								new sap.m.Text({
									text: " {i18n>registros}"
								})
							]
						}),
						new sap.m.HBox({
							alignItems: sap.m.FlexAlignItems.Center,
							justifyContent: sap.m.FlexJustifyContent.End,
							width: "50%",
							items: [
								new sap.m.Text({
									text: "{i18n>nro_novedad} :"
								}).addStyleClass("sapUiTinyMarginEnd"),
								new sap.m.SearchField({
									search: [oController.SearchNovedad, oController]
								}).addStyleClass("right")
							]
						})
					]
				}).addStyleClass("sapUiTinyMargin"),

				new sap.m.Table({
					id: oController.createId("oIndiceTable"),
					sticky: [sap.m.Sticky.ColumnHeaders],
					growing: true,
					growingThreshold: 100,
					columns: [
						new sap.m.Column({
							header: [
								new sap.m.Label({
									text: "{i18n>Nro_nov}"
								})
							]
						}),
						new sap.m.Column({
							header: [
								new sap.m.Label({
									text: "{i18n>Equipo}"
								})
							]
						}),
						//UNO
						new sap.m.Column({
							width: "85px",
							header: [
								new sap.m.Label({
									text: "{i18n>Tpo_nov}"
								})
							]
						}),
						new sap.m.Column({
							header: [
								new sap.m.Label({
									text: "{i18n>FechaHora}"
								})
							]
						}),
						new sap.m.Column({
							width: "70px",
							header: [
								new sap.m.Label({
									text: "{i18n>Estado}"
								})
							]
						}),
						new sap.m.Column({
							header: [
								new sap.m.Label({
									text: "{i18n>FallaEnLinea}"
								}).addStyleClass("col-M-left")
							]
						}),
						new sap.m.Column({
							header: [
								new sap.m.Label({
									text: "{i18n>Indisp}"
								})
							]
						}),
						// new sap.m.Column({
						// 	header: [
						// 		new sap.m.Label({
						// 			text: "{i18n>FallaRecierre}"
						// 		})
						// 	]
						// }),
						new sap.m.Column({
							header: [
								new sap.m.Label({
									text: "{i18n>InicioIndisp}"
								})
							],
							sortProperty: "InicioNove",
						}),
						new sap.m.Column({
							header: [
								new sap.m.Label({
									text: "{i18n>FinIndisp}"
								})
							]
						}),
						new sap.m.Column({
							//width: "15px",
							header: [
								new sap.m.Label({
									text: "{i18n>Distrito}"

								})
							],
							visible: "{visibleColumn>/visible}"
						}),
						new sap.m.Column({
							//width: "15px",
							header: [
								new sap.m.Label({
									text: "{i18n>Region}"
								})
							]
						}),
						new sap.m.Column({
							//width: "15px",
							header: [
								new sap.m.Label({
									text: "{i18n>Penalidad}"
								})
							]
						}),
						new sap.m.Column({
							//width: "15px",
							header: [
								new sap.m.Label({
									text: "{i18n>Motivo}"
								})
							]
						}),
						new sap.m.Column({
							//width: "15px",
							header: [
								new sap.m.Label({
									text: "{i18n>Causa}"
								})
							]
						}),
						new sap.m.Column({
							//width: "145px",
							//width: "15px",
							header: [
								new sap.m.Label({
									text: "{i18n>MotivoFalla}"

								})
							],
							visible: "{visibleColumnFa>/visible}"
						}),
						// new sap.m.Column({
						// 	//width: "145px",
						// 	//width: "15px",
						// 	header: [
						// 		new sap.m.Label({
						// 			text: "{i18n>MotivoFalla}"
						// 		})
						// 	]
						// }),
						new sap.m.Column({
							header: [
								new sap.m.Text({
									text: "Mto. Programado"
								})
							]
						}),
						new sap.m.Column({
							header: [
								new sap.m.Text({
									text: ""
								})
							]
						})
					],
					updateFinished: function () {
						var oItems = this.getItems();
						for (var row in oItems) {
							var ooItems = oItems[row].getBindingContext("Mantenimiento").getObject();
							if (ooItems.Estado === "GNI") {
								oItems[row].addStyleClass("StatusGNI");
							} else {
								oItems[row].removeStyleClass("StatusGNI");
							};

							if (ooItems.CodNovedad === "C") {
								oItems[row].addStyleClass("cmabio");
							} else {
								oItems[row].removeStyleClass("cmabio");
							};

						}

					},

				}).bindItems({
					path: "Mantenimiento>/Mantenimiento",
					sorter: new sap.ui.model.Sorter("InicioNove", false),
					template: new sap.m.ColumnListItem("onCells", {
						/*	visible: {
							parts: [{ path:"Mantenimiento>Estado" }],
							formatter: function (Estado) {
								if(Estado == "GNI"){
									 this.addStyleClass("StatusGNI");
								}
							return true;
							}

						},*/

						cells: [
							new sap.m.Text({
								text: "{Mantenimiento>IdNovedad}"
							}),
							new sap.m.Text({
								text: "{Mantenimiento>Equnr}"
								/*{
									parts: [{path: "Mantenimiento>CodigoEquipo"}],
									formatter: function (CodigoEquipo) {
										return oController.getEquipo(CodigoEquipo);
									}
								}*/
							}),
							//UNO

							new sap.m.Text({
								text: {
									parts: [{
										path: "Mantenimiento>CodNovedad"
									}, {
										path: "Novedades>/Novedades"
									}],
									formatter: function (CodigoTipo, tns) {

										return oController.getNovedad(CodigoTipo, tns);
									}
								}
							}),
							new sap.m.Text({
								text: {
									parts: [{
										path: "Mantenimiento>InicioNove"
									}],
									formatter: oController.formatDateTime
								}
							}),
							new sap.m.Text({
								text: {
									parts: [{
										path: "Mantenimiento>Estado",
									}]
									//formatter:oController.gniState
								}

							}).addStyleClass("fontWGti"),
							new sap.m.Text({
								text: "{= ${Mantenimiento>Fallalat} ? 'Si' : 'No' }"
								// text: "{Mantenimiento>Observ}"

							}).addStyleClass("pad-Num"),
							new sap.m.Text({
								text: "{= ${Mantenimiento>GenIndisponibilidad} ? 'Si' : 'No'}"
							}),
							// new sap.m.Text({
							// 	text: "{= ${Mantenimiento>Recierre} ? 'Si' : 'No'}"
							// }),
							new sap.m.Text({
								text: {
									path: "Mantenimiento>Iniciomtto",
									//path: "Mantenimiento>EntIndis",
									formatter: oController.formatDateTime
								}
							}),
							new sap.m.Text({
								text: {
									path: "Mantenimiento>Finmtto",
									//path: "Mantenimiento>EntDispo",
									formatter: oController.formatDateTime
								}
							}),
							new sap.m.Text({
								text: "{Mantenimiento>DescDistrito}",
								visible: "{visibleColumn>/visible}"
							}),
							new sap.m.Text({
								text: {
									path: "Mantenimiento>Region",
									formatter: oController.formatRegion
								}
							}),
							new sap.m.Text({
								text: {
									path: "Mantenimiento>Penalizacammesa",
									formatter: oController.formatPenalizaCammesa
								}
							}),
							new sap.m.Text({
								text: "{Mantenimiento>DescMotivo}"
							}),
							new sap.m.Text({
								text: "{Mantenimiento>DescCausa}"
							}),
							new sap.m.Text({
								text: {
									parts: ["Mantenimiento>Motivofalla", "MotivosFalla>/MotivosFalla"],
									formatter: oController.formatMotivoFalla
								},
								visible: "{visibleColumnFa>/visible}"

							}),
							new sap.m.CheckBox({
								// enabled: "{= !${Mantenimiento>Realizomantenimiento} }",
								selected: { // "{NewMant>/Realizomantenimiento}",
									parts: [{
										path: "Mantenimiento>Realizomantenimiento"
									}],
									formatter: oController.formatCheck
								},
								select: [oController.onMtoCheckSelected, oController]
							}).addStyleClass("textBlue"),
							new sap.ui.core.Icon({
								id: "lala",
								src: "sap-icon://edit",
								press: [oController.onEditMant, oController]
							}).addStyleClass("textBlue")
						]
					})
				})
			]
		}).addStyleClass("sapUiMediumMargin customTable");
		oPage.addContent(oContent);

		var app = new sap.m.App("myApp", {

			initialPage: "oPage"
		});
		app.addPage(oPage);
		return app;
	}

});