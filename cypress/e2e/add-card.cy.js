describe("Add card", () => {
    it("user adds item", () => {

        cy.login()

        cy.get("#add-to-cart-sauce-labs-backpack").click()
        cy.contains("Remove").should("be.visible")
        
        cy.get(".shopping_cart_badge").should("contain", "1")
    })
})