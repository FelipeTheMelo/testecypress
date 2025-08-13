/// <reference types="cypress" />

describe('Agenda de Contatos - EBAC', () => {
    const baseUrl = 'https://ebac-agenda-contatos-tan.vercel.app/';
    const nomeInicial = 'Felipe Melo';
    const nomeEditado = 'Felipe Melo Editado';
    const email = 'felipe.melo@example.com';
    const telefone = '11999999999';

    beforeEach(() => {
        cy.visit(baseUrl);
    });

    it('Deve incluir um novo contato', () => {
    cy.get('input[placeholder="Nome"]').type(nomeInicial);
    cy.get('input[placeholder="E-mail"]').type(email);
    cy.get('input[placeholder="Telefone"]').type(telefone);
    cy.contains('button', 'Adicionar').click();

    cy.contains(nomeInicial).should('exist');
    cy.contains(email).should('exist');
    });

    it('Deve alterar um contato existente', () => {
        cy.contains(nomeInicial).parent().find('button[title="Editar"]').click();
        cy.get('input[placeholder="Nome"]').clear().type(nomeEditado);
        cy.contains('button', 'Salvar').click();

        cy.contains(nomeEditado).should('exist');
    });

    it('Deve remover um contato', () => {
        cy.contains(nomeEditado).parent().find('button[title="Excluir"]').click();
        cy.contains(nomeEditado).should('not.exist');
    });
});