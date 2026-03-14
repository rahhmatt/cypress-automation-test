describe("Remove card", () => {
    it("remove items from cart", () => {

        cy.login()

        cy.get("#add-to-cart-sauce-labs-backpack").click()

        cy.get("#remove-sauce-labs-backpack").click()
        cy.get("#add-to-cart-sauce-labs-backpack").should("be.visible")

        cy.get("#shopping_cart_container").should("be.visible")
    })
})