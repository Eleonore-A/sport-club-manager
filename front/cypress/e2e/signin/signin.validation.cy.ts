import { expectStoreEmpty } from "../../support/auth.shared";

describe("champs du signin invalides", () => {
    beforeEach(() => {
        cy.visit("http://localhost:5173/signin");
    });

    it("vérifie qu'un email invalide et pas de mot de passe déclenchent les bons messages d'erreur aux bons endroits", () => {
        cy.get("#email").type("testexample.com", { delay: 100 });
        cy.get('button[type="submit"]').click();
        cy.url().should("eq", "http://localhost:5173/signin");
        cy.get(`[data-testid = "email-error"]`).should(
            "contain.text",
            "Email invalide",
        );
        cy.get(`[data-testid = "password-error"]`).should(
            "contain.text",
            "Le mot de passe est requis",
        );
        expectStoreEmpty();
    });

    it("vérifie qu'un email valide et pas de mot de passe déclenche seulement le bon message d'erreur au bon endroit", () => {
        cy.get("#email").type("test@example.com", { delay: 100 });
        cy.get('button[type="submit"]').click();
        cy.url().should("eq", "http://localhost:5173/signin");
        cy.get(`[data-testid = "password-error"]`).should(
            "contain.text",
            "Le mot de passe est requis",
        );
        cy.get(`[data-testid = "email-error"]`).should("not.exist");
        expectStoreEmpty();
    });
});
