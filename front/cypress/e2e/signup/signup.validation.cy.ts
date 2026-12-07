import { expectStoreEmpty } from "../../support/auth.shared";

const futureDate = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);

const tooOldDate = new Date(Date.now() - 130 * 365 * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);

const underageDate = new Date(Date.now() - 10 * 365 * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);

describe("dates invalides (autres champs valides)", () => {
    beforeEach(() => {
        cy.visit("http://localhost:5173/signup");
        cy.get("#email").type("test@example.com", { delay: 100 });
        cy.get("#password").type("azertyuiop123A?", { delay: 100 });
        cy.get("#passwordConfirm").type("azertyuiop123A?", { delay: 100 });
        cy.get("#firstName").type("John", { delay: 100 });
        cy.get("#lastName").type("Doe", { delay: 100 });
    });
    it("date dans le futur", () => {
        cy.get("#birthDate").type(futureDate, { delay: 100 });
        cy.get('button[type="submit"]').click();

        cy.get(`[data-testid = "birthDate-error"]`).should(
            "contain.text",
            "Vous êtes dans le turfu?",
        );
        cy.get('[data-testid$="-error"]').should("have.length", 1); //il ne doit y avoir qu'une seule erreur
        cy.url().should("eq", "http://localhost:5173/signup");
        expectStoreEmpty();
        cy.wait(2000);
    });

    it("date trop ancienne", () => {
        cy.get("#birthDate").type(tooOldDate, { delay: 100 });
        cy.get('button[type="submit"]').click();

        cy.get(`[data-testid = "birthDate-error"]`).should(
            "contain.text",
            "Bravo, vous avez battu le record de Jeanne Calment!",
        );
        cy.get('[data-testid$="-error"]').should("have.length", 1);
        cy.url().should("eq", "http://localhost:5173/signup");
        expectStoreEmpty();
        cy.wait(2000);
    });

    it("moins de 15 ans", () => {
        cy.get("#birthDate").type(underageDate, { delay: 100 });
        cy.get('button[type="submit"]').click();

        cy.get(`[data-testid = "birthDate-error"]`).should(
            "contain.text",
            "Vous devez avoir au moins 15 ans pour vous inscrire",
        );
        cy.get('[data-testid$="-error"]').should("have.length", 1);
        cy.url().should("eq", "http://localhost:5173/signup");
        expectStoreEmpty();
        cy.wait(2000);
    });
});
