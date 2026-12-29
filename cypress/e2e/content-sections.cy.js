describe('Portfolio - About', () => {
  beforeEach(() => {
    cy.visitPortfolio()
  })

  it('offers a resume download link', () => {
    cy.get('#about')
      .contains('a', 'Download Resume')
      .should('have.attr', 'href')
      .and('match', /resume\.pdf$/)
  })
})

describe('Portfolio - Expertise', () => {
  beforeEach(() => {
    cy.visitPortfolio()
  })

  const expectedCards = [
    'AI Quality & Evaluation',
    'Test Strategy & Planning',
    'Test Automation & Infrastructure',
    'Team Leadership & Mentoring',
    'Cross-Platform Coverage',
    'Data-Driven Quality',
  ]

  it('lists exactly the current expertise areas', () => {
    cy.get('#expertise').within(() => {
      cy.get('h3, h4').then(($headings) => {
        const titles = [...$headings].map((el) => el.textContent.trim())
        expect(titles).to.deep.equal(expectedCards)
      })
    })
  })
})

describe('Portfolio - Experience', () => {
  beforeEach(() => {
    cy.visitPortfolio()
  })

  const expectedRoles = [
    'Forward Deployed Engineer',
    'Staff Test Infrastructure Engineer',
    'Quality Assurance Analyst',
    'Senior Mobile Quality Assurance Engineer',
    'Director of QA → Live Producer',
  ]

  it('lists every role in reverse-chronological order', () => {
    cy.get('#experience').within(() => {
      cy.get('h3, h4').then(($headings) => {
        const titles = [...$headings].map((el) => el.textContent.trim())
        expect(titles).to.deep.equal(expectedRoles)
      })
    })
  })
})

describe('Portfolio - Selected Work', () => {
  beforeEach(() => {
    cy.visitPortfolio()
  })

  it('every external project link opens safely in a new tab', () => {
    cy.get('#work')
      .find('a[href^="http"]')
      .should('have.length.greaterThan', 0)
      .each(($link) => {
        cy.wrap($link).shouldOpenSafely()
      })
  })
})

describe('Portfolio - Contact', () => {
  beforeEach(() => {
    cy.visitPortfolio()
  })

  it('provides working email, LinkedIn, and GitHub links', () => {
    cy.get('#contact').within(() => {
      cy.contains('a', 'mkorybski@gmail.com')
        .should('have.attr', 'href', 'mailto:mkorybski@gmail.com')

      cy.contains('a', 'LinkedIn').shouldOpenSafely('https://www.linkedin.com/in/mattkorybski/')

      cy.contains('a', 'GitHub').shouldOpenSafely('https://github.com/cheesegod')
    })
  })

  it('offers a resume download that serves a PDF', () => {
    cy.get('#contact')
      .contains('a', 'Download Resume')
      .should('have.attr', 'download', 'Matthew_Korybski_Resume.pdf')
      .and('have.attr', 'href', 'resume.pdf')

    cy.request('/resume.pdf').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.headers['content-type']).to.include('application/pdf')
    })
  })
})
