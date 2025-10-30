/// <reference types="cypress" />

Given('je suis sur le site {string}', (s) => {
  cy.visit(s)
})

When('je saisi le username {string}', (s) => {
  cy.get("#user-name").type(s)
})
When('je saisi le password {string}', (s) => {
  cy.get("#password").type(s)
})

When('je clique sur le boutton login', () => {
  cy.get("#login-button").click()
}) 

Then("je suis redirige ver le dashbord", ()=>{
    cy.url().should("include", "inventory")
})

Then('un message d erreur est affiche', () => {
  cy.get("h3[data-test=error]").should("be.visible")
})



