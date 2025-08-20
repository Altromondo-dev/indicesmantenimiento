sap.ui.jsfragment("transener.indiceMantenimiento.view.Forms.LineFailure", {
	createContent: function (oController) {
		return new sap.m.VBox({
			items: [
				new sap.m.HBox({
					items: [
						new sap.m.VBox({
							width: "50%",
							items: [
								new sap.m.IconTabBar({
									headerMode: sap.m.IconTabHeaderMode.InLine,
									items: [
										new sap.m.IconTabFilter({
											design: sap.m.IconTabFilterDesign.Horizontal,
											icon: "sap-icon://shield",
											text: "General",
											content: [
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
																					enabled: false,
																					width: "50%"
																				}),
																				// new sap.m.Label({
																				// 	text: "Referencia:",
																				// 	layoutData: new sap.ui.layout.form.GridElementData({
																				// 		hCells: "4"
																				// 	})
																				// }).addStyleClass("customInlineLabel-b cusInliLa-c"),
																				// new sap.m.Input({
																				// 	value: "{NewMant>/Referencia}",
																				// 	enabled: false
																				// })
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
																		// new sap.ui.layout.form.FormElement({
																		// 	label: new sap.m.Label({
																		// 		text: "Ubicacion",
																		// 		layoutData: new sap.ui.layout.form.GridElementData({
																		// 			hCells: "4"
																		// 		})
																		// 	}),
																		// 	fields: [
																		// 		new sap.m.Select({
																		// 			items: {
																		// 				path: "Estaciones>/Estaciones",
																		// 				template: new sap.ui.core.Item({
																		// 					key: "{Estaciones>Estacion}",
																		// 					text: "{Estaciones>Codigo} - {Estaciones>Descripcion}" //"{Equipos>DescEquipo}"
																		// 				})
																		// 			},
																		// 			selectedKey: "{NewMant>/Tplnr}",
																		// 			enabled: false
																		// 		})
																		// 	]
																		// }),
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
																				}),

																				new sap.m.ComboBox({
																					items: {
																						path: "EquiposJsonModel>/Equipos",
																						template: new sap.ui.core.Item({
																							key: "{EquiposJsonModel>Codigo}",
																							text: "{EquiposJsonModel>Descripcion}"
																						})
																					},
																					selectedKey: "{NewMant>/Equnr}",
																					enabled: false,
																					showButton: false,
																				}
																				)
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
																	text: "Indisponible desde:",
																	textAlign: sap.ui.core.TextAlign.End,
																	wrapping: true,
																	layoutData: new sap.ui.layout.GridData({
																		span: "L3 M12 S12"
																	})
																}).addStyleClass("label"),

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
														// new sap.ui.layout.form.Form({
														// 	editable: true,
														// 	layout: new sap.ui.layout.form.GridLayout(),
														// 	formContainers: [
														// 		new sap.ui.layout.form.FormContainer({
														// 			formElements: [
														// 				new sap.ui.layout.form.FormElement({
														// 					label: new sap.m.Label({
														// 						text: "Tensión"
														// 					}),
														// 					fields: [
														// 						new sap.m.Input({
														// 							layoutData: new sap.ui.layout.form.GridElementData({
														// 								hCells: "7"
														// 							}),
														// 							enabled: false,
														// 							value: "{NewMant>/Tension}"
														// 						}),
														// 						new sap.m.CheckBox({
														// 							text: "Hubo Recierre",
														// 							layoutData: new sap.ui.layout.form.GridElementData({
														// 								hCells: "6"
														// 							}),
														// 							enabled: false,
														// 							selected: "{NewMant>/Recierre}",

														// 						})
														// 					]
														// 				})

														// 			]
														// 		})
														// 	]
														// }),
														new sap.ui.layout.Grid({
															vSpacing: 1,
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
																// new sap.m.Label({
																// 	text: "Fin Indisp por Mantenimiento",
																// 	textAlign: sap.ui.core.TextAlign.End,
																// 	layoutData: new sap.ui.layout.GridData({
																// 		span: "L6 M12 S12"
																// 	})
																// }).addStyleClass("customInlineLabel"),
																// new sap.m.DatePicker({
																// 	layoutData: new sap.ui.layout.GridData({
																// 		span: "L3 M12 S12"
																// 	}),
																// 	//value: "{NewMant>/FinMtto}",
																// 	change: [oController.updateFinMtto, oController],
																// 	displayFormat: "dd/MM/yyyy"
																// }),
																// new sap.m.TimePicker({
																// 	layoutData: new sap.ui.layout.GridData({
																// 		span: "L3 M12 S12"
																// 	}),
																// 	//value: "{NewMant>/FinMtto}",
																// 	change: [oController.updateFinMtto, oController],
																// 	displayFormat: "HH:mm"
																// }),
																new sap.m.CheckBox({
																	text: "Mtto Programado",
																	layoutData: new sap.ui.layout.GridData({
																		span: "L12 M12 S12"
																	}),
																	selected: "{NewMant>/Realizomantenimiento}"

																	//	select: oController.capturaCheck

																})
															]
														}).addStyleClass("sapUiMediumMarginTop"),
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
												})
											]
										}),
										new sap.m.IconTabFilter({
											design: sap.m.IconTabFilterDesign.Horizontal,
											icon: "sap-icon://discussion",
											text: "Comentarios",
											content: [
												new sap.m.VBox({
													items: [
														new sap.ui.layout.Grid({
															defaultSpan: "XL12 L12 M6 S12",
															vSpacing: 0,
															content: [
																new sap.m.TextArea({
																	value: "{CommentsFormJsonModel>/Comentario}",
																	width: "100%",
																	rows: 6,
																	editable: false

																}),

																new sap.m.Label({
																	text: "Inicio Indisp. por Mantenimiento",
																	textAlign: sap.ui.core.TextAlign.End,
																	layoutData: new sap.ui.layout.GridData({
																		span: "XL6 L3 M12 S12"
																	})
																}).addStyleClass("customInlineLabel"),

																new sap.m.Input({
																	layoutData: new sap.ui.layout.GridData({
																		span: "XL6 L3 M12 S12"
																	}),
																	enabled: false,
																	value: {
																		path: "{CommentsFormJsonModel>/HoraIni}",
																		formatter: oController.formatDate
																	}
																}).addStyleClass("displayA"),

																new sap.m.Label({
																	text: "Fin Indisp. por Mantenimiento",
																	textAlign: sap.ui.core.TextAlign.End,
																	layoutData: new sap.ui.layout.GridData({
																		span: "XL6 L3 M12 S12"
																	})
																}).addStyleClass("customInlineLabel"),
																new sap.m.Input({
																	layoutData: new sap.ui.layout.GridData({
																		span: "XL6 L3 M12 S12"
																	}),
																	enabled: false,
																	value: {
																		path: "{CommentsFormJsonModel>/HoraFin}",
																		formatter: oController.formatDate
																	}
																}),

															]
														}),
													]
												})
											]
										}),
										new sap.m.IconTabFilter({
											design: sap.m.IconTabFilterDesign.Horizontal,
											icon: "sap-icon://discussion",
											text: "Senalizaciones y Pruebas",
											content: [
												new sap.m.VBox({
													items: [
														new sap.m.Panel({
															headerText: "Señalizaciones",
															expandable: true,
															expanded: true,
															content: [

																new sap.m.Label({
																	text: "Señalizacion:"
																}),
																new sap.m.ScrollContainer({
																	vertical: true,
																	width: "100%",
																	height: "100%",
																	content: [
																		new sap.m.Table({
																			width: "175%",
																			items: "{SignalsListJsonModel>/Signals}",
																			columns: [
																				new sap.m.Column({
																					width: "70px",
																					header: new sap.m.Text({
																						text: "Cod. Rel.",
																					})
																				}),
																				new sap.m.Column({
																					width: "100px",
																					header: new sap.m.Text({
																						text: "Señalizacion.",
																					})
																				}),
																				new sap.m.Column({
																					width: "50px",
																					header: new sap.m.Text({
																						text: "RRPI"

																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "BZ"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "PITR"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "PIT0"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					hAlign: "Center",
																					header: new sap.m.Text({
																						text: "PIT1"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "PILI"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "E.T"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "K.M"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "FN"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "FR"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "FS"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "FT"
																					})
																				}),
																				new sap.m.Column({
																					header: new sap.m.Text({
																						text: "TX"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "RX"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "T2"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "Ts2"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "LI"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "RR"
																					})
																				}), new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "E.T"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "K.M"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "FN"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "FR"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "FS"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "FT"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "TX"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "RX"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "T2"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "Ts2"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "LI"
																					})
																				}),
																				new sap.m.Column({
																					width: "60px",
																					header: new sap.m.Text({
																						text: "RR"
																					})
																				})
																			],
																			items: {
																				path: "SignalsListJsonModel>/Signals",
																				template: new sap.m.ColumnListItem({

																					cells: [
																						new sap.m.Text({
																							text: "{SignalsListJsonModel>Posicion}"
																						}),
																						new sap.m.Text({
																							text: "{SignalsListJsonModel>Senializacion}"
																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Rrpi',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																						new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Bz',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Pitr',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Pito',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Pit1',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																						new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Pili',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																						new sap.m.Text({
																							text: {
																								path: 'SignalsListJsonModel>Et'
																							}
																						}),
																						new sap.m.Text({
																							text: {
																								path: 'SignalsListJsonModel>Km'
																							}
																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Fn',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Fr',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Fs',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Ft',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Tx',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Rx',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>T2',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Ts2',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																						new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Li',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Rr',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																						new sap.m.Text({
																							text: '{SignalsListJsonModel>Et2}'

																						}),
																						new sap.m.Text({
																							text: '{SignalsListJsonModel>Km2}'

																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Fn2',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Fr2',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Fs2',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																							new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Ft2',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																						new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Tx2',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																						new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Rx2',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																						new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>T22',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																						new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Ts2',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																						new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Li2',
																								formatter: oController.formatBooleanValues
																							}
																						}),
																						new sap.m.CheckBox({
																							selected: {
																								path: 'SignalsListJsonModel>Rr2',
																								formatter: oController.formatBooleanValues
																							}
																						}),

																					]
																				})
																			}
																		})
																	]
																})
															]
														}),
														new sap.m.Panel({
															headerText: "Pruebas",
															expandable: true,
															expanded: true,
															content: [
																new sap.m.Table({
																	width: "100%",
																	items: "{SignalsListJsonModel>/Signals}",
																	columns: [
																		new sap.m.Column({
																			width: "30px",
																			header: new sap.m.Text({
																				text: "Cod. Rel.",
																			})
																		}),
																		new sap.m.Column({
																			width: "90px",
																			header: new sap.m.Text({
																				text: "Comentario.",
																			})
																		}),
																		new sap.m.Column({
																			width: "50px",
																			header: new sap.m.Text({
																				text: "Fecha"

																			})
																		}),

																	],
																	items: {
																		path: "PruebasListJsonModel>/Pruebas",
																		template: new sap.m.ColumnListItem({

																			cells: [
																				new sap.m.Text({
																					text: "{PruebasListJsonModel>Posicion}"
																				}),
																				new sap.m.Text({
																					text: "{PruebasListJsonModel>Comentarios}"
																				}),
																				new sap.m.Text({
																					text: {
																						path: 'PruebasListJsonModel>HoraPrueba',
																						formatter: oController.formatDateTime
																					}
																				}),

																			]
																		})
																	}
																})
															]
														})
													]
												})
											]
										}),
									]
								}),

							]
						}),
						new sap.m.VBox({
							width: "50%",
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
														text: "Origen",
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
												// new sap.ui.layout.form.FormElement({
												// 	fields: [
												// 		new sap.m.CheckBox({
												// 			text: "Regulado",
												// 			selected: "{NewMant>/Regulado}"
												// 		})
												// 	]
												// }),
												// new sap.ui.layout.form.FormElement({
												// 	fields: [
												// 		new sap.m.CheckBox({
												// 			text: "Requirió mtto correctivo para E/S",
												// 			selected: "{NewMant>/Exclcalcindice}"
												// 		}),
												// 		new sap.m.Input({
												// 			//text: "N° Informe",
												// 			value: "{NewMant>/Nroinforme}"
												// 		})
												// 	]
												// }),

												new sap.ui.layout.form.FormElement({
													fields: [
														new sap.m.CheckBox({
															text: "Desde estructura",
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
														// new sap.m.Select({
														// 	items: {
														// 		path: "ExtremosModel>/ExtremosModel",
														// 		template: new sap.ui.core.Item({
														// 			key: "{ExtremosModel>Stand}",
														// 			text: "{ExtremosModel>Ktext}" //"{Equipos>DescEquipo}"
														// 		})
														// 	},
														// 	selectedKey: "{NewMant>/Extremo1}",
														// 	enabled: true

														// })
													]
												}),
												new sap.ui.layout.form.FormElement({
													fields: [
														new sap.m.CheckBox({
															text: "Hasta estructura",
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
														// new sap.m.Select({
														// 	items: {
														// 		path: "ExtremosModel>/ExtremosModel",
														// 		template: new sap.ui.core.Item({
														// 			key: "{ExtremosModel>Stand}",
														// 			text: "{ExtremosModel>Ktext}" //"{Equipos>DescEquipo}"
														// 		})
														// 	},
														// 	selectedKey: "{NewMant>/Extremo2}",
														// 	enabled: true

														// })
													]
												}),
												// new sap.ui.layout.form.FormElement({
												// 	label: new sap.m.Label({
												// 		layoutData: new sap.ui.layout.form.GridElementData({
												// 			hCells: "3"
												// 		}),
												// 		text: "Url"
												// 	}),
												// 	fields: [
												// 		new sap.m.Input({
												// 			layoutData: new sap.ui.layout.form.GridElementData({
												// 				hCells: "8"
												// 			}),
												// 			value: "{FragItem>/Url}",
												// 			enabled: true
												// 		}).addStyleClass("red-ee"),

												// 		new sap.m.Button({
												// 			layoutData: new sap.ui.layout.form.GridElementData({
												// 				//hCells: "3"
												// 			}),
												// 			icon: "sap-icon://action",
												// 			type: sap.m.ButtonType.Emphasized,
												// 			text: "Vista",
												// 			press: [oController.siteUrl, oController]
												// 		}).addStyleClass("sapMBtnInner sapMeditBtn")

												// 	]
												// }),
											]
										})
									]
								}).addStyleClass("sapUiMediumMargin"),
								// new sap.m.HBox({
								// 	justifyContent: sap.m.FlexJustifyContent.End,
								// 	items: [
								// 		new sap.m.Button({
								// 			text: "Aceptar",
								// 			press: [oController.onSaveChanges, oController]
								// 		}).addStyleClass("buttonInverted"),
								// 		new sap.m.Button({
								// 			text: "Cancelar",
								// 			press: [oController.closeDialog, oController]
								// 		}).addStyleClass("buttonInverted margin-left")
								// 	]
								// }).addStyleClass("hr")
							]
						}),
					]
				}),
				new sap.m.OverflowToolbar({
					content: [
						new sap.m.ToolbarSpacer(),
						new sap.m.Button({
							text: "Aceptar",
							press: [oController.onSaveChanges, oController]
						}),
						new sap.m.Button({
							text: "Cancelar",
							press: [oController.closeDialog, oController]
						}),
					]
				})
			]
		});
	}
});