export function expectStoreEmpty() {
    cy.window()
        .its("localStorage")
        .invoke("getItem", "auth-storage")
        .should("be.null");
}
