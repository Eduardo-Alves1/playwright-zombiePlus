import { test, expect } from '../support/index.js';


import data from '../support/fixtures/movies.json' assert { type: 'json' };
import { execQuery } from '../support/database.js';



test('Deve cadastrar um filme novo', async ({ page }) => {

    
    const movie = data.world_war_z
    
    await execQuery(`DELETE FROM public.movies WHERE title = '${movie.title}'`);
    
    await page.loginPage.visit();
    await page.loginPage.submitLoginForm('admin@zombieplus.com', 'pwd123');
    await page.moviesPage.IsLoggedIn();

    await page.moviesPage.createMovie(movie.title, movie.overview, movie.company, movie.release_year);

    await page.toast.containMessage('Cadastro realizado com sucesso!');
})
