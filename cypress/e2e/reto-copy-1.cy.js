describe('Reto técnico Demoblaze', () => {

  it('Agregar producto al carrito y validar popup', () => {

    // 1 y 2. Abrir página
    cy.visit('https://www.demoblaze.com/')

    // 3. Seleccionar producto
    cy.contains('Samsung galaxy s6', { timeout: 10000 }).click()

    // 4 y 5. Click en Add to cart
    cy.contains('Add to cart').click()

    // 6. Validar popup
    cy.on('window:alert', (text) => {
      expect(text).to.equal('Product added')
    })

  })

})
