sap.ui.jsfragment("transener.indiceMantenimiento.view.Forms.AdditionalSearch", {
	createContent: function (oController) {
		return new sap.ui.comp.filterbar.FilterBar({
			filterBarExpanded: true,
			persistencyKey: "additionalSearch",
			showGoButton: false,
			filterGroupItems: [
				new sap.ui.comp.filterbar.FilterGroupItem({
					visibleInAdvancedArea: true,
					groupName: "sap.ui.comp.filterbar.FilterBar.INTERNAL_GROUP",
					groupTitle: "{i18n>FilterA}",
					name: "TEquipo",
					label: "{i18n>TEquipo}",
					control: new sap.m.Select({
						items: {
							path: "TiposEquipos>/TiposEquipos",
							template: new sap.ui.core.Item({
								key: "{TiposEquipos>Tipo}",
								text: "{TiposEquipos>Descripcion}"
							})
						},
						forceSelection: false,
						selectedKey: "{Filters>/TEquipo}"
					})
				}),
				new sap.ui.comp.filterbar.FilterGroupItem({
					visibleInAdvancedArea: true,
					groupName: "sap.ui.comp.filterbar.FilterBar.INTERNAL_GROUP",
					groupTitle: "{i18n>FilterA}",
					name: "Equipo",
					label: "{i18n>Equipo}",
					control: new sap.m.Input({
						value: "{Filters>/Equipo}"
					})
				}),
				new sap.ui.comp.filterbar.FilterGroupItem({
					visibleInAdvancedArea: true,
					groupName: "sap.ui.comp.filterbar.FilterBar.INTERNAL_GROUP",
					groupTitle: "{i18n>FilterA}",
					name: "Region",
					label: "{i18n>Region}",
					control: new sap.m.Select({
						items: {
							path: "Regiones>/Regiones",
							template: new sap.ui.core.Item({
								key: "{Regiones>Werks}",
								text: "{Regiones>Name1}"
							})
						},
						forceSelection: false,
						selectedKey: "{Filters>/Region}"
					})
				}),
				new sap.ui.comp.filterbar.FilterGroupItem({
					groupName: "sap.ui.comp.filterbar.FilterBar.INTERNAL_GROUP",
					groupTitle: "{i18n>FilterA}",
					name: "Observ",
					label: "{i18n>Observ}",
					control: new sap.m.Input({
						value: "{Filters>/Observ}"
					})
				}),
				new sap.ui.comp.filterbar.FilterGroupItem({
					groupName: "sap.ui.comp.filterbar.FilterBar.INTERNAL_GROUP",
					groupTitle: "{i18n>FilterA}",
					name: "Regulado",
					label: "{i18n>Regulado}",
					control: new sap.m.Switch({
						type: "AcceptReject",
						state: "{Filters>/Regulado}"
					})
				}),
				new sap.ui.comp.filterbar.FilterGroupItem({
					groupName: "sap.ui.comp.filterbar.FilterBar.INTERNAL_GROUP",
					groupTitle: "{i18n>FilterA}",
					name: "Medidas",
					label: "{i18n>MedidasAdop}",
					control: new sap.m.Input({
						value: "{Filters>/Medidas}"
					})
				}),
				new sap.ui.comp.filterbar.FilterGroupItem({
					groupName: "sap.ui.comp.filterbar.FilterBar.INTERNAL_GROUP",
					groupTitle: "{i18n>FilterA}",
					name: "CodNovedad",
					label: "{i18n>TipoNovedad}",
					control: new sap.m.Select({
							items: {
								path: "Novedades>/Novedades",
								template: new sap.ui.core.Item({
									key: "{Novedades>CodigoNovedad}",
									text: "{Novedades>DescNovedad}"
								})
							},
							forceSelection: false,
							selectedKey: "{Filters>/CodNovedad}"
						})
						// control: new sap.m.Input({
						// 	value: "{Filters>/CodNovedad}"
						// })
				}),
				new sap.ui.comp.filterbar.FilterGroupItem({
					groupName: "sap.ui.comp.filterbar.FilterBar.INTERNAL_GROUP",
					groupTitle: "{i18n>FilterA}",
					name: "Recierre",
					label: "{i18n>Recierre}",
					control: new sap.m.Switch({
						type: "AcceptReject",
						state: "{Filters>/Recierre}"
					})
				}),
				new sap.ui.comp.filterbar.FilterGroupItem({
					groupName: "sap.ui.comp.filterbar.FilterBar.INTERNAL_GROUP",
					groupTitle: "{i18n>FilterA}",
					name: "Forzada",
					label: "{i18n>Forzada}",
					control: new sap.m.Switch({
						type: "AcceptReject",
						state: "{Filters>/Forzada}"
					})
				})
			]
		}).addStyleClass("customFilterBar");
	}
});