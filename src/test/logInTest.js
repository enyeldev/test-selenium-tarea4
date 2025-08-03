import { savePicture } from "../utils/utils.js";
import { By } from "selenium-webdriver";

export const testLoginCorrecto = async (driver, addToReport, reportFileDir) => {
  await driver.findElement(By.id("username")).sendKeys("Pedro");
  await driver.findElement(By.id("password")).sendKeys("pedro123456");
  await driver.sleep(1000);
  await driver.findElement(By.id("btnSubmit")).click();

  addToReport(
    "Validacion login exitoso",
    true,
    reportFileDir,
    await savePicture(driver, "login-exitoso")
  );
};

export const testLoginFallido = async (driver, addToReport, reportFileDir) => {
  await driver.findElement(By.id("btnSubmit")).click();

  addToReport(
    "Validacion login fallido",
    true,
    reportFileDir,
    await savePicture(driver, "login-fallido")
  );
};
