import { test, expect } from '../support/index.js';
import { faker } from '@faker-js/faker';


// Instância do Page Object; criada a cada teste no hook beforeEach.


test('Deve cadastrar um lead na lista de espera', async ({ page }) => {

  const leadName = faker.person.fullName()
  const leadEmail = faker.internet.email()
  
  await page.landingPage.visit()

  await page.landingPage.openLeadModal()

  await page.landingPage.submitLeadForm(leadName, leadEmail)

  const message = 'Agradecemos por compartilhar seus dados conosco. Em breve, nossa equipe entrará em contato!'
  await page.toast.containMessage(message)

});

test('Não deve cadastrar quando o email já existe', async ({ page, request }) => {

  const leadName = faker.person.fullName()
  const leadEmail = faker.internet.email()

  const newLead = await request.post('http://localhost:3333/leads', {
    data: {
      name: leadName,
      email: leadEmail,
    }
  }) 

  expect(newLead.ok()).toBeTruthy()

  await page.landingPage.visit()
  await page.landingPage.openLeadModal()
  await page.landingPage.submitLeadForm(leadName, leadEmail)


  const message = 'O endereço de e-mail fornecido já está registrado em nossa fila de espera.'
  await page.toast.containMessage(message)

});

test('Não deve cadadastrar com o Email inválido', async ({ page }) => {

  await page.landingPage.visit()
  await page.landingPage.openLeadModal()  


  await page.landingPage.submitLeadForm('Eduardo Alves', 'eduardo.zombieplus.com')

  await page.landingPage.alertHaveText('Email incorreto')

  //await page.waitForTimeout(5000)
});

test('Não deve cadadastrar com o campo Nome em Branco', async ({ page }) => {
  
  //visit
  await page.landingPage.visit()

  // openLeadModal
  await page.landingPage.openLeadModal()

  // submitLeadForm
  await page.landingPage.submitLeadForm('', 'eduardo.alves@zombieplus.com')

  // alertHaveText
  await page.landingPage.alertHaveText('Campo obrigatório')

  //await page.waitForTimeout(5000)
});

test('Não deve cadadastrar com o campo Email em Branco', async ({ page }) => {
  
  //visit
  await page.landingPage.visit()

  // openLeadModal
  await page.landingPage.openLeadModal()

  await page.landingPage.submitLeadForm('Eduardo Alves', '')  
  
  await page.landingPage.alertHaveText('Campo obrigatório')

  //await page.waitForTimeout(5000)
}); 

test('Não deve cadadastrar com os campos em Branco', async ({ page }) => {
  
  //visit
  await page.landingPage.visit()
  
  // openLeadModal
  await page.landingPage.openLeadModal() 

  // submitLeadForm
  await page.landingPage.submitLeadForm('', '')
  
  // alertHaveText
  await page.landingPage.alertHaveText(['Campo obrigatório', 'Campo obrigatório'])

  //await page.waitForTimeout(5000)
});