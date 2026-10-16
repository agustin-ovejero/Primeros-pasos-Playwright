import {test,expect} from "@playwright/test"

// Estructura: nombre del test, especificaciones paso a paso
test("T01-Login happy path",async({page})=>{
    await page.goto("https://practicesoftwaretesting.com/")
    //Validamos que el titulo pertenesca a la pagina
    await expect(page).toHaveTitle("Practice Software Testing - Toolshop - v5.0")
});