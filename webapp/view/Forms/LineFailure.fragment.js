sap.ui.jsfragment("transener.indiceMantenimiento.view.Forms.LineFailure", {
	createContent: function (oController) {
		return new sap.m.VBox({
			items: [
				new sap.m.HBox({
					items: [
						new sap.m.VBox({
							items: [
								new sap.ui.layout.form.Form({
									editable: true,
									layout: new sap.ui.layout.form.GridLayout(),
									formContainers: [
										new sap.ui.layout.form.FormContainer({
											formElements: [
												new sap.ui.layout.form.FormElement({
													label: new sap.m.Label({
														text: "N° de Novedad",
														layoutData: new sap.ui.layout.form.GridElementData({
															hCells: "4"
														})
													}),
													fields: [
														new sap.m.Input({
															value: "{NewMant>/IdNovedad}",
															enabled: false
														}),
														new sap.m.Label({
															text: "Referencia:",
															layoutData: new sap.ui.layout.form.GridElementData({
																hCells: "4"
															})
														}).addStyleClass("customInlineLabel-b cusInliLa-c"),
														new sap.m.Input({
															value: "{NewMant>/Referencia}",
															enabled: false
														})
													]
												}),
												new sap.ui.layout.form.FormElement({
													label: new sap.m.Label({
														text: "Novedad",
														layoutData: new sap.ui.layout.form.GridElementData({
															hCells: "4"
														})
													}),
													fields: [
														new sap.m.Select({
															items: {
																path: "Novedades>/Novedades",
																template: new sap.ui.core.Item({
																	key: "{Novedades>CodigoNovedad}",
																	text: "{Novedades>DescNovedad}" //"{Equipos>DescEquipo}"
																})
															},
															selectedKey: "{NewMant>/CodNovedad}",
															enabled: false
														})
													]
												}),
												new sap.ui.layout.form.FormElement({
													label: new sap.m.Label({
														text: "Tipo",
														layoutData: new sap.ui.layout.form.GridElementData({
															hCells: "4"
														})
													}),
													fields: [
														new sap.m.Select({
															items: {
																path: "TiposEquipos>/TiposEquipos",
																template: new sap.ui.core.Item({
																	key: "{TiposEquipos>Tipo}",
																	text: "{TiposEquipos>Descripcion}" //"{Equipos>DescEquipo}"
																})
															},
															selectedKey: "{NewMant>/CodTipo}",
															enabled: false
														})
													]
												}),
												new sap.ui.layout.form.FormElement({
													label: new sap.m.Label({
														text: "Ubicacion",
														layoutData: new sap.ui.layout.form.GridElementData({
															hCells: "4"
														})
													}),
													fields: [
														new sap.m.Select({
															items: {
																path: "Estaciones>/Estaciones",
																template: new sap.ui.core.Item({
																	key: "{Estaciones>Estacion}",
																	text: "{Estaciones>Codigo} - {Estaciones>Descripcion}" //"{Equipos>DescEquipo}"
																})
															},
															selectedKey: "{NewMant>/Tplnr}",
															enabled: false
														})
													]
												}),
												new sap.ui.layout.form.FormElement({
													label: new sap.m.Label({
														text: "Equipo",
														layoutData: new sap.ui.layout.form.GridElementData({
															hCells: "4"
														})
													}),
													fields: [
														new sap.m.Input({
															layoutData: new sap.ui.layout.form.GridElementData({
																hCells: "4"
															}),
															value: "{NewMant>/Equnr}",
															enabled: false
														})
														// new sap.m.Input({
														// 	layoutData: new sap.ui.layout.form.GridElementData({
														// 		hCells: "8"
														// 	}),
														// 	value: "{NewMant>/EquipoDescripcion}",
														// 	enabled: false
														// })
													]
												})
											]
										})
									]
								}),
								new sap.ui.layout.Grid({
									vSpacing: 0,
									content: [
										new sap.m.Label({
											text: "Fecha",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M12 S12",
												indent: "L3"
											})
										}),
										new sap.m.Label({
											text: "Hora",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M12 S12"
											})
										}),
										new sap.m.Label({
											text: "Subindice",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M12 S12"
											})
										}),
										new sap.m.Label({
											text: "Indisponible desde",
											textAlign: sap.ui.core.TextAlign.End,
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M12 S12"
											})
										}).addStyleClass("customInlineLabel"),
										//Nigga
										new sap.m.Input({
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M12 S12"
											}),
											enabled: false,
											value: {
												path: "NewMant>/EntIndis",
												formatter: oController.formatDate
											},
											visible: "{NewMantVisibleA>/visible}"
										}).addStyleClass("displayA"),
										new sap.m.Input({
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M12 S12"
											}),
											enabled: false,
											value: {
												path: "NewMant>/EntIndis",
												formatter: oController.formatTime
											},
											visible: "{NewMantVisibleA>/visible}"
										}).addStyleClass("displayA"),
										//Algo bien Nigga InicioNove
										new sap.m.Input({
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M12 S12"
											}),
											enabled: false,
											value: {
												path: "NewMant>/InicioNove",
												formatter: oController.formatDate
											},
											visible: "{NewMantVisibleB>/visible}"
												//visible:false
										}).addStyleClass("displayB"),
										new sap.m.Input({
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M12 S12"
											}),
											enabled: false,
											value: {
												path: "NewMant>/InicioNove",
												formatter: oController.formatTime
											},
											visible: "{NewMantVisibleB>/visible}"
												//visible:false
										}).addStyleClass("displayB"),

										new sap.m.Input({
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M12 S12"
											}),
											enabled: false,
											value: "{NewMant>/Subindice}"
										})
									]
								}),
								new sap.ui.layout.form.Form({
									editable: true,
									layout: new sap.ui.layout.form.GridLayout(),
									formContainers: [
										new sap.ui.layout.form.FormContainer({
											formElements: [
												new sap.ui.layout.form.FormElement({
													label: new sap.m.Label({
														text: "Tensión"
													}),
													fields: [
														new sap.m.Input({
															layoutData: new sap.ui.layout.form.GridElementData({
																hCells: "7"
															}),
															enabled: false,
															value: "{NewMant>/Tension}"
														}),
														new sap.m.CheckBox({
															text: "Hubo Recierre",
															layoutData: new sap.ui.layout.form.GridElementData({
																hCells: "6"
															}),
															enabled: false,
															selected: "{NewMant>/Recierre}",

														})
													]
												})

											]
										})
									]
								}),
								new sap.ui.layout.Grid({
									vSpacing: 0,
									content: [
										new sap.m.Panel({
											content: [
												new sap.m.Title({
													level: sap.ui.core.TitleLevel.H5,
													text: "Indisponibilidad por mantenimiento"
												})
											],
											layoutData: new sap.ui.layout.GridData({
												span: "L12 M12 S12"
											})
										}).addStyleClass("noVerticalPadding customTitlePanel"),
										new sap.m.Label({
											text: "Fecha",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M12 S12",
												indent: "L6"
											})
										}).addStyleClass("customPanel"),
										new sap.m.Label({
											text: "Hora",
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M12 S12"
											})
										}).addStyleClass("customPanel"),
										new sap.m.Label({
											text: "Inicio Indisp por Mantenimiento",
											textAlign: sap.ui.core.TextAlign.End,
											layoutData: new sap.ui.layout.GridData({
												span: "L6 M12 S12"
											})
										}).addStyleClass("customInlineLabel"),
										new sap.m.DatePicker({
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M12 S12"
											}),
											dateValue: "{NewMant>/IniciomttoFecha}",
											change: [oController.updateInicioMtto, oController],
											displayFormat: "dd/MM/yyyy"
										}),
										new sap.m.TimePicker({
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M12 S12"
											}),
											dateValue: "{NewMant>/IniciomttoHora}",
											change: [oController.updateInicioMtto, oController],
											displayFormat: "HH:mm"
										}),
										new sap.m.Label({
											text: "Fin Indisp por Mantenimiento",
											textAlign: sap.ui.core.TextAlign.End,
											layoutData: new sap.ui.layout.GridData({
												span: "L6 M12 S12"
											})
										}).addStyleClass("customInlineLabel"),
										new sap.m.DatePicker({
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M12 S12"
											}),
											//value: "{NewMant>/FinMtto}",
											change: [oController.updateFinMtto, oController],
											displayFormat: "dd/MM/yyyy"
										}),
										new sap.m.TimePicker({
											layoutData: new sap.ui.layout.GridData({
												span: "L3 M12 S12"
											}),
											//value: "{NewMant>/FinMtto}",
											change: [oController.updateFinMtto, oController],
											displayFormat: "HH:mm"
										}),
										new sap.m.CheckBox({
											text: "Se realizo mantenimiento",
											layoutData: new sap.ui.layout.GridData({
												span: "L12 M12 S12"
											}),
										//	selected: "{NewMant>/Realizomantenimiento}"
												//Esto es extraño el displayFormat	selected: {// "{NewMant>/Realizomantenimiento}",
											selected: {// "{NewMant>/Realizomantenimiento}",
															parts: [{
															path: "NewMant>/Realizomantenimiento"
															}],	
															formatter: oController.formatCheck } ,
											select: oController.capturaCheck	
											
										})
									]
								}),
								new sap.ui.layout.form.Form({
									editable: true,
									layout: new sap.ui.layout.form.GridLayout(),
									formContainers: [
										new sap.ui.layout.form.FormContainer({
											formElements: [
												new sap.ui.layout.form.FormElement({
													label: new sap.m.Label({
														text: "(Horario)",
														layoutData: new sap.ui.layout.form.GridElementData({
															hCells: "3"
														})
													}),
													fields: [
														new sap.m.Input({
															layoutData: new sap.ui.layout.form.GridElementData({
																hCells: "7"
															}),
															enabled: false,
															value: {
																parts: [
																	"NewMant>/Iniciomtto",
																	"NewMant>/Finmtto"
																],
																formatter: oController.getDiffTime
															}
														}),
														new sap.m.Label({
															text: "(Decimal)",
															textAlign: sap.ui.core.TextAlign.End,
															layoutData: new sap.ui.layout.form.GridElementData({
																hCells: "3"
															})
														}).addStyleClass("customInlineLabel-b"),
														new sap.m.Input({
															layoutData: new sap.ui.layout.form.GridElementData({
																hCells: "3"
															}),
															enabled: false,
															value: {
																parts: [
																	"NewMant>/Iniciomtto",
																	"NewMant>/Finmtto"
																],
																formatter: oController.getDiffTime
															}
														})
													]
												})
											]
										})
									]
								})
							]
						}),
						new sap.m.VBox({
							items: [
								new sap.ui.layout.form.Form({
									editable: true,
									layout: new sap.ui.layout.form.GridLayout(),
									formContainers: [
										new sap.ui.layout.form.FormContainer({
											formElements: [
												new sap.ui.layout.form.FormElement({
													fields: [
														new sap.m.CheckBox({
															text: "Falla en LAT",
															selected: "{NewMant>/Fallalat}",
															// enabled:"{NewMant>/Recierre}"
															enabled: true
														})
													]
												}),
												new sap.ui.layout.form.FormElement({
													label: new sap.m.Label({
														text: "Región",
														layoutData: new sap.ui.layout.form.GridElementData({
															hCells: "4"
														})
													}),
													fields: [
														new sap.m.Input({
															layoutData: new sap.ui.layout.form.GridElementData({
																hCells: "5"
															}),
															enabled: false,
															value: {
																path: "NewMant>/Region",
																formatter: oController.splitId
															},
														}),
														new sap.m.Select({
															layoutData: new sap.ui.layout.form.GridElementData({
																hCells: "7"
															}),
															items: {
																path: "Regiones>/Regiones",
																template: new sap.ui.core.Item({
																	key: "{Regiones>Werks}",
																	text: "{Regiones>Name1}" //"{Equipos>DescEquipo}"
																})
															},
															selectedKey: "{NewMant>/Region}",
															change: [oController.regionChanged, oController]
														})
													]
												}),
												new sap.ui.layout.form.FormElement({
													label: new sap.m.Label({
														text: "Distrito"
													}),
													fields: [
														new sap.m.Select({
															layoutData: new sap.ui.layout.form.GridElementData({
																hCells: "12"
															}),
															items: {
																path: "Distritos>/Distritos",
																template: new sap.ui.core.Item({
																	key: "{Distritos>Distrito}",
																	text: "{Distritos>DescDistrito}" //"{Equipos>DescEquipo}"
																})
															},
															forceSelection: false,
															selectedKey: "{NewMant>/Distrito}",
															enabled: "{= ${NewMant>/Empresa} === '300'}"
														})
													]
												}),
												new sap.ui.layout.form.FormElement({
													label: new sap.m.Label({
														text: "Motivo de Falla",
														layoutData: new sap.ui.layout.form.GridElementData({
															hCells: "4"
														})
													}),
													fields: [
														new sap.m.Select({
															items: {
																path: "MotivosFalla>/MotivosFalla",
																template: new sap.ui.core.Item({
																	key: "{MotivosFalla>Valkey}",
																	text: "{MotivosFalla>Valtext}" //"{Equipos>DescEquipo}"
																})
															},
															selectedKey: "{NewMant>/Motivofalla}"
															///enabled:false
															//enabled: "{EnabledEmpresaModel>/EnabledEmpresa}"
														})
													]
												})
											]
										})
									]
								}),
								new sap.m.Panel({
									content: [
										new sap.m.VBox({
											items: [
												new sap.m.Label({
													text: "Observaciones"
												}),
												new sap.m.TextArea({
													width: "100%",
													rows: 6,
													value: "{NewMant>/Observ}"
												})
											]
										})
									]
								}),
								new sap.ui.layout.form.Form({
									editable: true,
									layout: new sap.ui.layout.form.GridLayout(),
									formContainers: [
										new sap.ui.layout.form.FormContainer({
											formElements: [
												new sap.ui.layout.form.FormElement({
													fields: [
														new sap.m.CheckBox({
															text: "Regulado",
															selected: "{NewMant>/Regulado}"
														})
													]
												}),
												new sap.ui.layout.form.FormElement({
													fields: [
														new sap.m.CheckBox({
															text: "Requirió mtto correctivo para E/S",
															selected: "{NewMant>/Exclcalcindice}"
														}),
														new sap.m.Input({
															//text: "N° Informe",
															value: "{NewMant>/Nroinforme}"
														})
													]
												}),

												new sap.ui.layout.form.FormElement({
													fields: [
														new sap.m.CheckBox({
															text: "Extr 1",
															layoutData: new sap.ui.layout.form.GridElementData({
																hCells: "3",

															}),
															selected: "{NewMant>/Extremo1x}",
															enabled: false

														}),
														new sap.m.Input({
															layoutData: new sap.ui.layout.form.GridElementData({
																hCells: "3",

															}),
															value: "{NewMant>/Extremo1}",
															enabled: false
														}),
														new sap.m.Input({
															value: "{NewMant>/Extremo1km}"
														}),
														new sap.m.Select({
															items: {
																path: "ExtremosModel>/ExtremosModel",
																template: new sap.ui.core.Item({
																	key: "{ExtremosModel>Stand}",
																	text: "{ExtremosModel>Ktext}" //"{Equipos>DescEquipo}"
																})
															},
															selectedKey: "{NewMant>/Extremo1}",
															enabled: true

														})
													]
												}),
												new sap.ui.layout.form.FormElement({
													fields: [
														new sap.m.CheckBox({
															text: "Extr 2",
															layoutData: new sap.ui.layout.form.GridElementData({
																hCells: "3",

															}),
															selected: "{NewMant>/Extremo2x}",
															enabled: false

														}),
														new sap.m.Input({
															layoutData: new sap.ui.layout.form.GridElementData({
																hCells: "3",

															}),
															value: "{NewMant>/Extremo2}",
															enabled: false
														}),
														new sap.m.Input({
															//value: "{NewMant>/Nroinforme}"
															value: "{NewMant>/Extremo2km}"
														}),
														new sap.m.Select({
															items: {
																path: "ExtremosModel>/ExtremosModel",
																template: new sap.ui.core.Item({
																	key: "{ExtremosModel>Stand}",
																	text: "{ExtremosModel>Ktext}" //"{Equipos>DescEquipo}"
																})
															},
															selectedKey: "{NewMant>/Extremo2}",
															enabled: true

														})
													]
												}),
												new sap.ui.layout.form.FormElement({
													label: new sap.m.Label({
														layoutData: new sap.ui.layout.form.GridElementData({
															hCells: "3"
														}),
														text: "Url"
													}),
													fields: [
														new sap.m.Input({
															layoutData: new sap.ui.layout.form.GridElementData({
																hCells: "8"
															}),
															value: "{FragItem>/Url}",
															enabled: true
														}).addStyleClass("red-ee"),

														new sap.m.Button({
															layoutData: new sap.ui.layout.form.GridElementData({
																//hCells: "3"
															}),
															icon: "sap-icon://action",
															type: sap.m.ButtonType.Emphasized,
															text: "Vista",
															press: [oController.siteUrl, oController]
														}).addStyleClass("sapMBtnInner sapMeditBtn")

													]
												}),
											]
										})
									]
								}),
								new sap.m.HBox({
									justifyContent: sap.m.FlexJustifyContent.End,
									items: [
										new sap.m.Button({
											text: "Aceptar",
											press: [oController.onSaveChanges, oController]
										}).addStyleClass("buttonInverted"),
										new sap.m.Button({
											text: "Cancelar",
											press: [oController.closeDialog, oController]
										}).addStyleClass("buttonInverted margin-left")
									]
								}).addStyleClass("hr")
							]
						})
					]
				})
			]
		});
	}
});