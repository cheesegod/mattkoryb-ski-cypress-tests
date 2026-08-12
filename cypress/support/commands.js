// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('visitPortfolio', (path = '/') => {
  cy.visit(path)
})

Cypress.Commands.add('shouldOpenSafely', { prevSubject: true }, (subject, expectedHref) => {
  cy.wrap(subject)
    .should('have.attr', 'target', '_blank')
    .and('have.attr', 'rel', 'noopener')

  if (expectedHref) {
    cy.wrap(subject).should('have.attr', 'href', expectedHref)
  }
})