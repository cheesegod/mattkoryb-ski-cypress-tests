describe('Portfolio - Navigation', () => {
  beforeEach(() => {
    cy.visitPortfolio()
  })

  const navSections = ['about', 'expertise', 'experience', 'work', 'contact']

  it('renders a nav link for every section', () => {
    navSections.forEach((section) => {
      cy.get('nav').find(`a[href="#${section}"]`).should('exist')
    })
  })

  navSections.forEach((section) => {
    it(`scrolls to the ${section} section when its nav link is clicked`, () => {
      cy.get('nav').find(`a[href="#${section}"]`).click()
      cy.location('hash').should('eq', `#${section}`)
      cy.get(`#${section}`).should('be.visible')
    })
  })

  it('the logo link is inert while already at the top', () => {
    cy.get('#nav-arrow').should('have.css', 'pointer-events', 'none')
  })

  it('the logo link returns to the hero section once scrolled away from it', () => {
    cy.get('nav').find('a[href="#contact"]').click()
    cy.location('hash').should('eq', '#contact')
    cy.get('#nav-arrow').should('not.have.css', 'pointer-events', 'none')
    cy.get('#nav-arrow').click()
    cy.location('hash').should('eq', '#hero')
  })
})

describe('Portfolio - Hero', () => {
  beforeEach(() => {
    cy.visitPortfolio()
  })

  it('displays the name and tagline', () => {
    cy.get('#hero').within(() => {
      cy.get('h1').should('be.visible').and('contain.text', 'Korybski')
      // .hero-title is a typewriter animation that rotates between phrases
      // (e.g. "Quality Engineering Leader", "AI ..."), so we can't assert
      // exact text without risking flakiness — just that it renders content.
      cy.get('.hero-title').should('be.visible').invoke('text').should('not.be.empty')
    })
  })

  it('"See My Work" CTA scrolls to the experience section', () => {
    cy.contains('a', 'See My Work').click()
    cy.location('hash').should('eq', '#experience')
  })

  it('"Get in Touch" CTA scrolls to the contact section', () => {
    cy.contains('a', 'Get in Touch').click()
    cy.location('hash').should('eq', '#contact')
  })

  it('social links point to the right destinations and open safely in a new tab', () => {
    cy.get('#hero').within(() => {
      cy.get('a[aria-label="Email"]')
        .should('have.attr', 'href', 'mailto:mkorybski@gmail.com')

      cy.get('a[aria-label="LinkedIn"]').shouldOpenSafely('https://www.linkedin.com/in/mattkorybski/')

      cy.get('a[aria-label="GitHub"]').shouldOpenSafely('https://github.com/cheesegod')
    })
  })
})
