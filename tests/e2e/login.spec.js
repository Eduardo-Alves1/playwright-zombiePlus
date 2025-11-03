import { test } from '../support/index.js';



test('Deve logar como Administrador', async ({ page }) => {
  await page.loginPage.visit()
  await page.loginPage.submitLoginForm('admin@zombieplus.com', 'pwd123');
  await page.moviesPage.IsLoggedIn();

});

test('Não deve logar com senha Incorreta ', async ({ page }) => {
  await page.loginPage.visit()
  await page.loginPage.submitLoginForm('admin@zombieplus.com', 'pwd1234');

  const message = 'Oops!Ocorreu um erro ao tentar efetuar o login. Por favor, verifique suas credenciais e tente novamente.'
  await page.toast.containMessage(message);

});

test('Não deve logar com quando o email for inválido', async ({ page }) => {
  await page.loginPage.visit()
  await page.loginPage.submitLoginForm('www.adminzombieplus.com', 'pwd1234');

  await page.loginPage.alertEmailHaveText('Email incorreto')

});

test('Não deve logar com quando o email não é preenchido', async ({ page }) => {
  await page.loginPage.visit()
  await page.loginPage.submitLoginForm('', 'pwd1234');

  await page.loginPage.alertHaveText('Campo obrigatório')

});

test('Não deve logar com quando a senha não é preenchido', async ({ page }) => {
  await page.loginPage.visit()
  await page.loginPage.submitLoginForm('admin@zombieplus.com', '');
  await page.loginPage.alertHaveText('Campo obrigatório')

});

test('Não deve logar quenncquando o email e a senha não são preenchidos', async ({ page }) => {
  await page.loginPage.visit()
  await page.loginPage.submitLoginForm('', '');
  await page.loginPage.alertHaveText(['Campo obrigatório', 'Campo obrigatório'])

});