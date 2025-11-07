import { test, expect } from '../support/index.js';
import { faker } from '@faker-js/faker';


test('Deve cadastrar um lead na lista de espera', async ({ page }) => {
  
  const leadName = faker.person.fullName()
  const leadEmail = faker.internet.email()

  await page.login.do('admin@zombieplus.com', 'pwd123', 'Admin');
  await page.leads.visit()
  await page.leads.openLeadModal()

  await page.leads.submitLeadForm(leadName, leadEmail)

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

  await page.leads.visit()

  await page.leads.openLeadModal()
  await page.leads.submitLeadForm(leadName, leadEmail)


  const message = 'O endereço de e-mail fornecido já está registrado em nossa fila de espera.'
  await page.toast.containMessage(message)

});

test('Não deve cadadastrar com o Email inválido', async ({ page }) => {
  await page.leads.visit()
  await page.leads.openLeadModal()
  await page.leads.submitLeadForm('Eduardo Alves', 'eduardo.zombieplus.com')
  await page.leads.alertHaveText('Email incorreto')

});

test('Não deve cadadastrar com o campo Nome em Branco', async ({ page }) => {
  
  await page.leads.visit()

  await page.leads.openLeadModal()

  await page.leads.submitLeadForm('', 'eduardo.alves@zombieplus.com')
  // alertHaveText
  await page.leads.alertHaveText('Campo obrigatório')

});

test('Não deve cadadastrar com o campo Email em Branco', async ({ page }) => {

  await page.leads.visit()

  await page.leads.openLeadModal()

  await page.leads.submitLeadForm('Eduardo Alves', '')  
  
  await page.leads.alertHaveText('Campo obrigatório')

}); 

test('Não deve cadadastrar com os campos em Branco', async ({ page }) => {

  await page.leads.visit()

  await page.leads.openLeadModal() 

  await page.leads.submitLeadForm('', '')
  
  await page.leads.alertHaveText(['Campo obrigatório', 'Campo obrigatório'])

});