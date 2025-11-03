import { test as base, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage.js';
import { Toast } from '../pages/Components.js';
import { MoviesPage } from '../pages/MoviesPage.js';
import { LandingPage } from '../pages/LandingPage.js';



const test = base.extend({
    page: async ({ page}, use) =>{
        await use({
            ...page,
            loginPage: new LoginPage(page),
            toast: new Toast(page),
            moviesPage: new MoviesPage(page),
            landingPage: new LandingPage(page),
        })
    }
})

export { test, expect }
