<reference types ="cypress"/>

const payload_reserva = require("../fixtures/reserva.json");
const reserva_alterada = require("../fixtures/reserva-alterada.json");

//funcionalidade
describe('Buscar dispositivo', () => {})
 

  // CT
  it ('Buscar di{{spositivo existente', () => {
    cy.request ({
        method: 'GET',
        url: 'https://api.restful-api.dev/objects/3'
    });
    });
 // CT
  it ('Buscar dispositivo inexistente', () => {
    cy.request ({
        method: 'GET',
        url: 'https://api.restful-api.dev/objects/3213123sad'
        failOnStatusCode: false
        }).then (() =>{});
    });

