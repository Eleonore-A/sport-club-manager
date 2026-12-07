describe("test visuel", () => {
    it("vérifie que tout est visible", () => {
        cy.visit("http://localhost:5173/signin");
        cy.get("#email").should("be.visible");
        cy.get("#password").should("be.visible");
        cy.get('button[type="submit"]')
            .should("be.visible")
            .and("contain.text", "Se connecter");
    });
});

describe("test de connexion", () => {
    it("vérifie que la connexion se passe bien", () => {
        cy.visit("http://localhost:5173/signin");
        cy.get("#email").type("test@example.com", { delay: 100 });
        cy.get("#password").type("azertyuiop123A?", { delay: 100 });
        cy.intercept("POST", "**/auth/signin", {
            statusCode: 200,
            body: {
                user: {
                    firstName: "John",
                    email: "test@example.com",
                    role: "FOLLOWER",
                },
                accessToken: "blablablablablablablablablablabla",
            },
        }).as("signin");
        cy.get('button[type="submit"]').click();
        cy.wait("@signin")
            .its("request.body")
            .should((body) => {
                expect(body).to.deep.equal({
                    email: "test@example.com",
                    password: "azertyuiop123A?",
                });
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
