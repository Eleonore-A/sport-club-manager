describe("test visuel", () => {
    it("vérifie que tout est visible", () => {
        cy.visit("http://localhost:5173/signup");
        cy.get("#email").should("be.visible");
        cy.get("#password").should("be.visible");
        cy.get("#passwordConfirm").should("be.visible");
        cy.get("#firstName").should("be.visible");
        cy.get("#lastName").should("be.visible");
        cy.get("#birthDate").should("be.visible");
        cy.get('button[type="submit"]')
            .should("be.visible")
            .and("contain.text", "S'inscrire");
    });
});

describe("test d'inscription", () => {
    it("vérifie que l'incription se passe bien", () => {
        cy.visit("http://localhost:5173/signup");
        cy.get("#email").type("test@example.com", { delay: 100 });
        cy.get("#password").type("azertyuiop123A?", { delay: 100 });
        cy.get("#passwordConfirm").type("azertyuiop123A?", { delay: 100 });
        cy.get("#firstName").type("John", { delay: 100 });
        cy.get("#lastName").type("Doe", { delay: 100 });
        cy.get("#birthDate").type("1990-01-01", { delay: 100 });
        cy.intercept("POST", "**/auth/signup", {
            statusCode: 201,
            body: {
                user: {
                    firstName: "John",
                    email: "test@example.com",
                    role: "FOLLOWER",
                },
                accessToken: "blablablablablablablabla",
            },
        }).as("signup");
        cy.get('button[type="submit"]').click();
        cy.wait("@signup")
            .its("request.body")
            .should((body) => {
                expect(body).to.have.property("email", "test@example.com");
                expect(body).to.not.have.property("passwordConfirm");
            });
        cy.url().should("eq", "http://localhost:5173/");
        cy.window()
            .its("localStorage")
            .invoke("getItem", "auth-storage")
            .should("not.be.null")
            .then((stored) => {
                const { state } = JSON.parse(stored as string);

                expect(state.accessToken, "accessToken")
                    .to.be.a("string")
                    .and.not.equal("");
                expect(state.user.firstName, "firstName")
                    .to.be.a("string")
                    .and.not.equal("");
                expect(state.user.role, "role").to.be.oneOf([
                    "FOLLOWER",
                    "PLAYER",
                    "COACH",
                ]);
            });

        cy.wait(2000);
    });
});
