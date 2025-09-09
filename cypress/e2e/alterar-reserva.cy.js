<reference types ="cypress"/>

const payload_reserva = require("../fixtures/reserva.json");
const reserva_alterada = require("../fixtures/reserva-alterada.json");

//funcionalidade
describe("Alterar Reserva", () => {
  var token;

  beforeEach ({} => {
    //login
    cy.request({
      method: "POST",
      url: "/auth",
      body:{
        username:"admin",
        password:"password123",
      },
    }).then ((resposta) => {
      token = resposta.body.token;
      console.log("MEU TOKEN: ", token);
    });
   }); 


  }
})
 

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

