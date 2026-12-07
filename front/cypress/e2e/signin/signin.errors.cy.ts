import { expectStoreEmpty } from "../../support/auth.shared";

describe("connexion : erreurs du serveur", () => {
    beforeEach(() => {
        cy.visit("http://localhost:5173/signin");
        cy.get("#email").type("test@example.com");
        cy.get("#password").type("azertyuiop123A?");
    });

    it("affiche un message si les identifiants sont incorrects (401)", () => {
        cy.intercept("POST", "**/auth/signin", {
            statusCode: 401,
            body: { statusCode: 401, message: "Unauthorized" },
        }).as("signin");

        cy.get('button[type="submit"]').click();
        cy.wait("@signin");

        cy.contains("Email ou mot de passe incorrect.").should("be.visible");
        cy.url().should("eq", "http://localhost:5173/signin");
        expectStoreEmpty();
    });

    it("affiche un message si le serveur est injoignable", () => {
        cy.intercept("POST", "**/auth/signin", { forceNetworkError: true }).as(
            "signin",
        );

        cy.get('button[type="submit"]').click();
        cy.wait("@signin");

        cy.contains(
            "Impossible de joindre le serveur. Réessayez plus tard.",
        ).should("be.visible");
        cy.url().should("eq", "http://localhost:5173/signin");
        expectStoreEmpty();
    });
});
