import { test } from '../support/index.js';

import data from '../support/fixtures/movies.json' assert { type: 'json' };
import { execQuery } from '../support/database.js';


test('Deve cadastrar um filme novo', async ({ page }) => {

    const movie = data.world_war_z
    await execQuery(`DELETE FROM public.movies WHERE title = '${movie.title}'`);
    await page.login.do('admin@zombieplus.com', 'pwd123');
    await page.movies.createMovie(movie.title, movie.overview, movie.company, movie.release_year);
    await page.toast.containMessage('Cadastro realizado com sucesso!');
})

test('Não deve cadastrar quando o s compos obrigatórios não forem preenchidos', async ({ page }) => {
    
    await page.login.do('admin@zombieplus.com', 'pwd123');
    await page.movies.goForm();
    await page.movies.submit();
    await page.movies.alertHaveText([
        'Por favor, informe o título.', 
        'Por favor, informe a sinopse.', 
        'Por favor, informe a empresa distribuidora.',
        'Por favor, informe o ano de lançamento.',
    ]);
})
