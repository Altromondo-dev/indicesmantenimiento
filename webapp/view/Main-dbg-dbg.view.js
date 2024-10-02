sap.ui.jsview("transener.indiceMantenimiento.view.Main", {

	getControllerName: function() {
		return "transener.indiceMantenimiento.controller.Main";
	},

	createContent: function(oController) {
		var oPage = new sap.m.Page({
			showHeader: false,
			backgroundDesign: sap.m.PageBackgroundDesign.Solid,
			footer: new sap.m.Bar({
				contentRight: [
					new sap.m.Button({
						icon: "sap-icon://customize",
						type: sap.m.ButtonType.Emphasized,
						text: "{i18n>Parameters}"
					}).addStyleClass("sapUiTinyMarginEnd"),
					new sap.m.Button({
						icon: "sap-icon://documents",
						type: sap.m.ButtonType.Emphasized,
						text: "{i18n>Reports}",
					})
				]
			}),

		});
		var oContent = new sap.m.VBox({
			items: [
				new sap.m.Title({
					text: "{i18n>appTitle}",
					titleStyle: sap.ui.core.TitleLevel.H3,
					level: sap.ui.core.TitleLevel.H3,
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
						],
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
													})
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
													})
												})
											]
										}),
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "{i18n>Desde}",
												layoutData: new sap.ui.layout.GridData({
													span: "L2 M2 S4"
												})
											}),
											fields: [
												new sap.m.DatePicker({
													displayFormat: "dd/MM/yyyy",
													layoutData: new sap.ui.layout.GridData({
														span: "L4 M4 S8"
													})
												})
											]
										}),
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "{i18n>Desde}",
												layoutData: new sap.ui.layout.GridData({
													span: "L2 M2 S4"
												})
											}),
											fields: [
												new sap.m.DatePicker({
													displayFormat: "dd/MM/yyyy",
													layoutData: new sap.ui.layout.GridData({
														span: "L4 M4 S8"
													})
												})
											]
										}),
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "{i18n>Hasta}",
												layoutData: new sap.ui.layout.GridData({
													span: "L2 M2 S4"
												})
											}),
											fields: [
												new sap.m.DatePicker({
													displayFormat: "dd/MM/yyyy",
													layoutData: new sap.ui.layout.GridData({
														span: "L4 M4 S8"
													})
												})
											]
										}),
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "{i18n>Hasta}",
												layoutData: new sap.ui.layout.GridData({
													span: "L2 M2 S4"
												})
											}),
											fields: [
												new sap.m.DatePicker({
													displayFormat: "dd/MM/yyyy",
													layoutData: new sap.ui.layout.GridData({
														span: "L4 M4 S8"
													})
												})
											]
										})

									]
								}),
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
													})
												})
											]
										}),
										new sap.ui.layout.form.FormElement({
											label: new sap.m.Label({
												text: "{i18n>GroupMotivo}",
												layoutData: new sap.ui.layout.GridData({
													span: "L6 M6 S12"
												})
											}),
											fields: [
												new sap.m.ComboBox({
													layoutData: new sap.ui.layout.GridData({
														span: "L6 M6 S12"
													})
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
													})
												})
											]
										}),

									]
								}),
							]
						}),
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
							text: "{i18n>Limpiar}"
						}),
						
						new sap.m.Button({
							icon: "sap-icon://search",
							text: "{i18n>Aplicar}",
							type: sap.m.ButtonType.Emphasized,
							press: [oController.onSearch, oController]
						}).addStyleClass("right")
					]
				}).addStyleClass("customPanel"),
				new sap.m.HBox({
				    alignContent: sap.m.FlexAlignContent.Center,
				    width: "auto",
				    items : [
				        new sap.m.HBox({
        				    alignItems: sap.m.FlexAlignItems.Center,
        				    width: "50%",
        				    items : [
        				        new sap.m.Text({
        				            text: "{Mantenimiento>/Total}"
            				    }).addStyleClass("sapUiTinyMarginEnd"),
            				    new sap.m.Text({
            				        text: " {i18n>registros}"
            				    }),
        				    ]
				        }),
				        new sap.m.HBox({
        				    alignItems: sap.m.FlexAlignItems.Center,
        				    justifyContent : sap.m.FlexJustifyContent.End,
        				    width: "50%",
        				    items : [
        				        new sap.m.Text({
        				            text: "{i18n>nro_novedad} :"
            				    }).addStyleClass("sapUiTinyMarginEnd"),
            				    new sap.m.SearchField().addStyleClass("right")
        				    ]
				        }),
				       ]
				}).addStyleClass("sapUiTinyMargin"),
				new sap.m.Table({
					columns: [
						new sap.m.Column({
						    width: "105px",
							header: [
								new sap.m.Label({text: "{i18n>Equipo}"})
							]
						}),
						new sap.m.Column({
						    width: "42px",
							header: [
								new sap.m.Label({text: "{i18n>Tpo_nov}"	})
							]
						}),
						new sap.m.Column({
						    width: "95px",
							header: [
								new sap.m.Label({text: "{i18n>FechaHora}"})
							]
						}),
						new sap.m.Column({
						    width: "47px",
							header: [
								new sap.m.Label({text: "{i18n>Nro_nov}"})
							]
						}),
						new sap.m.Column({
						    width: "45px",
							header: [
								new sap.m.Label({text: "{i18n>Estado}"})
							]
						}),
						new sap.m.Column({
						    width: "60px",
							header: [
								new sap.m.Label({text: "{i18n>TEstado}"})
							]
						}),
						new sap.m.Column({
						    width: "35px",
							header: [
								new sap.m.Label({text: "{i18n>Desc}"})
							]
						}),
						new sap.m.Column({
						    width: "45px",
							header: [
								new sap.m.Label({text: "{i18n>Indisp}"})
							]
						}),
						// new sap.m.Column({
						//     width: "85px",
						// 	header: [
						// 		new sap.m.Label({text: "{i18n>FallaRecierre}"})
						// 	]
						// }),
						new sap.m.Column({
						    width: "45px",
							header: [
								new sap.m.Label({text: "{i18n>XXXXX}"})
							]
						}),
						new sap.m.Column({
						    width: "95px",
							header: [
								new sap.m.Label({ text: "{i18n>InicioIndisp}"})
							]
						}),
						new sap.m.Column({
						    width: "95px",
							header: [
								new sap.m.Label({ text: "{i18n>FinIndisp}"})
							]
						}),
						new sap.m.Column({
						    width: "75px",
							header: [
								new sap.m.Label({ text: "{i18n>Grupo}"})
							]
						}),
						new sap.m.Column({
						    width: "75px",
							header: [
								new sap.m.Label({ text: "{i18n>Motivo}"})
							]
						}),
						new sap.m.Column({
						    width: "145px",
							header: [
								new sap.m.Label({ text: "{i18n>MotivoFalla}"})
							]
						}),
						new sap.m.Column({
							header: [
								new sap.m.Text({ text: ""})
							]
						}),
					]
				}).bindItems({
			    	path: "Mantenimiento>/Mantenimiento", 
					template: new sap.m.ColumnListItem({
					    cells: [
					       new sap.m.Text({ text: "{Mantenimiento>Equipo}" }),
					       new sap.m.Text({ text: "{Mantenimiento>Tpo_Novedad}" }),
					       new sap.m.Text({ text: "{Mantenimiento>Fecha}" }),
					       new sap.m.Text({ text: "{Mantenimiento>Nro_Novedad}" }),
					       new sap.m.Text({ text: "{Mantenimiento>Estado}" }),
					       new sap.m.Text({ text: "{Mantenimiento>Tpo_Equipo}" }),
					       new sap.m.Text({ text: "{Mantenimiento>Desc}" }),
					       new sap.m.Text({ text: "{Mantenimiento>Indisp}" }),
					       //new sap.m.Text({ text: "{Mantenimiento>Falla_Recierre}" }),
					       new sap.m.Text({ text: "{Mantenimiento>XXXXX}" }),
					       new sap.m.Text({ text: "{Mantenimiento>Inicio_Indisp_Mant}" }),
					       new sap.m.Text({ text: "{Mantenimiento>Fin_Indisp_Mant}" }),
					       new sap.m.Text({ text: "{Mantenimiento>Grupo}" }),
					       new sap.m.Text({ text: "{Mantenimiento>Motivo}" }),
					       new sap.m.Text({ text: "{Mantenimiento>Motivo_Falla}" }),
					       new sap.ui.core.Icon({
								src: "sap-icon://edit",
								press: [oController.onEditMant, oController]
							}).addStyleClass("textBlue"),
					       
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