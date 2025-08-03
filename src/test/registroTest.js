import { savePicture } from "../utils/utils.js";
import { By } from "selenium-webdriver";

export const testRegistroFallido = async (
  driver,
  addToReport,
  reportFileDir
) => {
  await driver.get("http://localhost:5173/singUp");
  await driver.findElement(By.id("btnSubmit")).click();

  addToReport(
    "Validacion registro fallido",
    true,
    reportFileDir,
    await savePicture(driver, "registro-fallido")
  );
};

export async function testRegistroExitoso(driver, addToReport, reportFileDir) {
  await driver.findElement(By.id("username")).sendKeys("Pedro");
  await driver.findElement(By.id("password")).sendKeys("pedro123456");
  await driver.sleep(1000);
  await driver.findElement(By.id("btnSubmit")).click();

  addToReport(
    "Validacion registro exitoso",
    true,
    reportFileDir,
    await savePicture(driver, "registro-exitoso")
  );
}
