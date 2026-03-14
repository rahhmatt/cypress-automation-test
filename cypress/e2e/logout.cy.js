describe("User logout", () => {
    it("user logout", () => {

        cy.login()

        cy.get("#react-burger-menu-btn").click()
         cy.get("#logout_sidebar_link").click()

        cy.url().should("include", "https://www.saucedemo.com")
    })
})