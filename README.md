#### 📘 Mini Proyecto SAPUI5 – Formulario de Datos Personales

#### 📌 Descripción
Este proyecto es una aplicación básica desarrollada con SAPUI5 que permite:
    -Introducir datos personales mediante un formulario.
    -Guardar la información en un modelo JSON.
    -Visualizar todas las personas registradas en una tabla.
    -Mostrar un resumen de los datos introducidos mediante un mensaje emergente.

El objetivo del proyecto es practicar:
    -Data Binding
    -Uso de JSONModel
    -Internacionalización (i18n)
    -Controles básicos de SAPUI5
    -Arquitectura MVC

#### 🧱 Funcionalidades

La vista principal contiene un formulario con los siguientes campos:
Campo	                Tipo de Control
Nombre	                Input (texto libre)
Apellidos	            Input (texto libre)
Fecha de nacimiento	    DatePicker
Correo electrónico	    Input (type="Email")
Género	                RadioButtonGroup
Signo del zodiaco	    ComboBox
Guardar	                Button

Al pulsar Guardar:
    -Se crea un objeto Persona
    -Se añade al modelo JSON
    -Se muestra un MessageBox con un resumen (Nombre y Apellidos)
    -Se actualiza automáticamente la tabla inferior


#### 🧠 Modelo de Datos
Se utiliza un JSONModel asociado a la vista:
new JSONModel([]);

Cada persona tiene la siguiente estructura:
{
  nombre: "",
  apellidos: "",
  fecha: "",
  email: "",
  genero: "",
  signoZodiaco: ""
}

La tabla está enlazada directamente a la raíz del modelo:
items="{Personas>/}"


#### 🌍 Internacionalización (i18n)

Todos los textos de la aplicación se obtienen desde:
/webapp/i18n/i18n.properties

Ejemplo:
labelNombre=Nombre
labelApellidos=Apellidos
labelFecha=Fecha de nacimiento
labelEmail=Correo electrónico
labelGenero=Género
labelSigno=Signo del zodiaco
btnGuardar=Guardar
tablaNombre=Nombre
tablaApellidos=Apellidos

Uso en la vista:
<Label text="{i18n>labelNombre}" />


#### 🖥 Controles SAPUI5 Utilizados
sap.m.Input
sap.m.DatePicker
sap.m.RadioButtonGroup
sap.m.ComboBox
sap.m.Table
sap.m.MessageBox
sap.m.Label
sap.m.Button
sap.m.ColumnListItem



## Application Details
|               |
| ------------- |
|**Generation Date and Time**<br>Thu Feb 26 2026 10:35:17 GMT+0000 (Coordinated Universal Time)|
|**App Generator**<br>SAP Fiori Application Generator|
|**App Generator Version**<br>1.20.3|
|**Generation Platform**<br>SAP Business Application Studio|
|**Template Used**<br>Basic|
|**Service Type**<br>None|
|**Service URL**<br>N/A|
|**Module Name**<br>proyecto-formulario-personas|
|**Application Title**<br>Formulario Datos Personales|
|**Namespace**<br>|
|**UI5 Theme**<br>sap_horizon|
|**UI5 Version**<br>1.145.0|
|**Enable TypeScript**<br>False|
|**Add Eslint configuration**<br>False|

## proyecto-formulario-personas

An SAP Fiori application.

### Starting the generated app

-   This app has been generated using the SAP Fiori tools - App Generator, as part of the SAP Fiori tools suite.  To launch the generated application, run the following from the generated application root folder:

```
    npm start
```

#### Pre-requisites:

1. Active NodeJS LTS (Long Term Support) version and associated supported NPM version.  (See https://nodejs.org)