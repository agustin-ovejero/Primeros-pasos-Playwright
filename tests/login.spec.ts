import {test,expect} from "@playwright/test"
// Importamos defineconfig para probar la configuración especial en el test
import {defineConfig} from "@playwright/test"
export default defineConfig({
  use: {
    // Emulates the browser locale.
    locale: 'es-ES', // No funciono, tuve que ponerlo en el config de playbright
    timezoneId: 'Europe/Madrid',
  },
});

// Estructa: nombre del test, especificaciones paso a paso
test("T01-Login happy path",async({page})=>{

    // Vamos a la pagina
    await page.goto("https://practicesoftwaretesting.com/")
    //Validamos que el titulo pertenesca a la pagina
    //await expect(page).toHaveTitle("Practice Software Testing - Toolshop - v5.0")

    // 1.Paso: click en el botón iniciar sesión
    await page.getByTestId("nav-sign-in").click()
    // 2.Paso: complear el mail y la contraseña
    await page.getByTestId("email").fill("customer@practicesoftwaretesting.com")
    await page.getByTestId("password").fill("welcome01")
    //---
    // 3.Paso: Presionar el botón iniciar sessión
    await page.getByTestId("login-submit").click()
    // 4.Paso: Comprobamos que estamos en la pagina
    await expect(page.getByTestId("page-title")).toContainText("Mi cuenta")
});