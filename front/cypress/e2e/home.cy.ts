/// <reference types="cypress" />

describe("Page d'accueil - posts et modales", () => {

    // On intercepte l'appel a jsonplaceholder pour avoir des donnees stables
    // (sinon le test dependrait du reseau et des 100 posts reels).
    beforeEach(() => {
        cy.intercept("GET", "**/posts", { fixture: "posts.json" }).as("getPosts");

        cy.visit("/", {
            onBeforeLoad(win) {
                // Le presse-papier du navigateur n'est pas accessible en test :
                // on remplace writeText par un stub qu'on pourra inspecter.
                if (!win.navigator.clipboard) {
                    Object.defineProperty(win.navigator, "clipboard", {
                        value: { writeText: () => Promise.resolve() },
                    });
                }
                cy.stub(win.navigator.clipboard, "writeText")
                    .as("writeText")
                    .resolves();
            },
        });

        cy.wait("@getPosts");
    });

    // Helper : le bloc (carte + boutons + modales) du post a l'index donne
    const postAt = (index: number) => cy.get(".card").eq(index).parent();

    it("affiche les posts recus de l'API", () => {
        cy.get(".card").should("have.length", 3);

        cy.get(".card").first().within(() => {
            cy.contains("Premier post de test").should("be.visible");
            cy.contains("Corps du premier post de test.").should("be.visible");
        });

        cy.contains(".card", "Troisieme post de test").should("be.visible");
    });

    it("affiche les 3 boutons d'interaction sur chaque post", () => {
        cy.get(".card").each((_card, index) => {
            postAt(index).find("button.btn-circle").should("have.length", 3);
        });
    });

    it("ouvre la modale de partage au clic sur le bouton partage", () => {
        // Aucune modale ouverte au depart
        cy.get("dialog[open]").should("not.exist");

        postAt(0).find("button.btn-circle").eq(0).click();

        postAt(0).find("dialog").eq(0).should("have.attr", "open");
        cy.contains("h3", "Partager").should("be.visible");
    });

    it("affiche le bon lien de partage pour le post clique", () => {
        // 2e post de la fixture -> id 2
        postAt(1).find("button.btn-circle").eq(0).click();

        postAt(1).find("dialog[open] input")
            .should("have.value", `${window.location.origin}/posts/2`)
            .and("have.attr", "readonly");
    });

    it("copie le lien dans le presse-papier et affiche 'Copié !'", () => {
        postAt(0).find("button.btn-circle").eq(0).click();

        postAt(0).find("dialog[open]").contains("button", "Copier").click();

        cy.get("@writeText").should(
            "have.been.calledWith",
            `${window.location.origin}/posts/1`
        );

        postAt(0).find("dialog[open]")
            .contains("button", "Copié !")
            .should("be.visible");
    });

    it("ferme la modale de partage au clic sur le fond", () => {
        postAt(0).find("button.btn-circle").eq(0).click();
        postAt(0).find("dialog[open]").should("exist");

        postAt(0).find("dialog[open] .modal-backdrop button").click({ force: true });

        cy.get("dialog[open]").should("not.exist");
    });

    it("ouvre la modale de commentaires au clic sur le bouton commentaire", () => {
        postAt(0).find("button.btn-circle").eq(1).click();

        // la 2e dialog du bloc = modale commentaires
        postAt(0).find("dialog").eq(1).should("have.attr", "open");
    });

    it("n'ouvre aucune modale au clic sur le bouton like", () => {
        postAt(0).find("button.btn-circle").eq(2).click();

        cy.get("dialog[open]").should("not.exist");
    });
});
