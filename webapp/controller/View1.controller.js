sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox"
], (Controller, JSONModel, MessageBox) => {
    "use strict";

    return Controller.extend("proyectoformulariopersonas.controller.View1", {
        onInit() {
            // Crear modelo JSON
            var oModel = new JSONModel([]);

            // Asignamos el modelo a la vista
            this.getView().setModel(oModel,"Personas");
        },
        onGuardar : function(){
            let genero = "";
            // Asignamos el valor del genero en funcion del radio button marcado
            switch(this.getView().byId("rbGenero").getSelectedIndex()){
                case 0:
                    genero = "Masculino"
                    break;
                case 1:
                    genero = "Femenino"
                    break;
                default:
                    genero = "Otro"
                    break;
            }
            // Asignamos los valores de la nueva persona en un objeto
            var oPersona = {
                nombre: this.getView().byId("inputNombre").getValue(),
                apellidos: this.getView().byId("inputApellidos").getValue(),
                fecha: this.getView().byId("dpFecha").getValue(),
                email: this.getView().byId("inputEmail").getValue(),
                genero: genero,
                signoZodiaco: this.getView().byId("cbSigno").getSelectedItem() 
                    ? this.getView().byId("cbSigno").getSelectedItem().getText() 
                    : "No seleccionado"
            }
            // Obtenemos el modelo y los datos del modelo
            var oModel = this.getView().getModel("Personas");
            var oData = oModel.getData();
            // Añadimos la nueva persona a los datos y actualizamos los datos
            oData.push(oPersona);
            oModel.setData(oData);

            MessageBox.success("Nombre: " + oPersona.nombre + "\nApellidos: " + oPersona.apellidos );
        }
    });
});