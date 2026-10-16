import {test,expect} from "@playwright/test"

// Estructura: nombre del test, especificaciones paso a paso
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
    await expect(page.getByTestId("page-title")).toContainText("Mi account")
});