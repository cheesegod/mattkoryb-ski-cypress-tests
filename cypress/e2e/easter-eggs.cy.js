describe('Portfolio - Geocities easter egg', () => {
  beforeEach(() => {
    cy.visitPortfolio()
  })

  it('footer link leads to the retro page, which links back to the normal site', () => {
    cy.get('footer').contains('a', 'OLD SCHOOL page').click()

    cy.location('pathname').should('eq', '/geocities')
    cy.title().should('match', /KEWL HOMEPAGE/i)

    cy.contains('a', 'click here for my NORMAL website')
      .should('have.attr', 'href', '/')
      .click()

    cy.location('pathname').should('eq', '/')
  })
})

describe('Portfolio - Flavor Town easter egg', () => {
  beforeEach(() => {
    cy.visitPortfolio()
  })

  it('is hidden until the secret code is typed', () => {
    cy.get('#flavor-town').should('not.have.class', 'open')
  })

  it('typing "slammajamma" opens it, and clicking anywhere closes it', () => {
    cy.get('body').type('slammajamma')

    cy.get('#flavor-town')
      .should('have.class', 'open')
      .within(() => {
        cy.contains('WELCOME TO FLAVOR TOWN').should('be.visible')
        cy.get('img[alt="Guy Fieri"]').should('be.visible')
      })

    cy.get('#flavor-town').click()
    cy.get('#flavor-town').should('not.have.class', 'open')
  })
})
