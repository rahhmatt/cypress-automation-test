describe("Login failed", () => {
    it("user failed to login", () => {
        
        cy.visit("https://www.saucedemo.com")

        cy.get("#user-name").type("standard_user")
        cy.get("#password").type("password-salah")

        cy.get("#login-button").click()

        cy.contains("Epic sadface").should("be.visible")
    })
})