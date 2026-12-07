import { expectStoreEmpty } from "../../support/auth.shared";

describe("inscription : erreurs du serveur", () => {
    // formulaire valide rempli avant chaque test : seule la réponse du back change
    beforeEach(() => {
        cy.visit("http://localhost:5173/signup");
        cy.get("#email").type("test@example.com");
        cy.get("#password").type("azertyuiop123A?");
        cy.get("#passwordConfirm").type("azertyuiop123A?");
        cy.get("#firstName").type("John");
        cy.get("#lastName").type("Doe");
        cy.get("#birthDate").type("1990-01-01");
    });

    it("affiche un message si l'email est déjà utilisé (409)", () => {
        cy.intercept("POST", "**/auth/signup", {
            statusCode: 409,
            body: { statusCode: 409, message: "Conflict" },
        }).as("signup");

        cy.get('button[type="submit"]').click();
        cy.wait("@signup");

        cy.contains("Un compte existe déjà avec cet email.").should(
            "be.visible",
        );
        cy.url().should("eq", "http://localhost:5173/signup");
        expectStoreEmpty();
    });

    it("affiche un message si le serveur est injoignable", () => {
        cy.intercept("POST", "**/auth/signup", { forceNetworkError: true }).as(
            "signup",
        );

        cy.get('button[type="submit"]').click();
        cy.wait("@signup");

        cy.contains(
            "Impossible de joindre le serveur. Réessayez plus tard.",
        ).should("be.visible");
        cy.url().should("eq", "http://localhost:5173/signup");
        expectStoreEmpty();
    });
});
