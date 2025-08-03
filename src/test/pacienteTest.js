import { savePicture } from "../utils/utils.js";
import { By } from "selenium-webdriver";

export const testRegistroPacienteFallido = async (
  driver,
  addToReport,
  reportFileDir
) => {
  await driver.sleep(2000);
  await driver.findElement(By.id("btnSubmit")).click();

  addToReport(
    "Validacion registro de paciente fallido",
    true,
    reportFileDir,
    await savePicture(driver, "registro-paciente-fallido")
  );
};

export const testRegistroPacienteExitoso = async (
  driver,
  addToReport,
  reportFileDir
) => {
  await driver.sleep(2000);
  await driver.findElement(By.id("name")).sendKeys("Tobby");
  await driver.findElement(By.id("caretaker")).sendKeys("Enyel Medrano");
  await driver.findElement(By.id("email")).sendKeys("enyel@gmail.com");
  await driver.findElement(By.id("date")).sendKeys("02/15/2025");
  await driver.findElement(By.id("symptoms")).sendKeys("No quiere comer nada.");
  await driver.findElement(By.id("btnSubmit")).click();

  await driver.sleep(2000);

  addToReport(
    "Validacion registro de paciente exitoso",
    true,
    reportFileDir,
    await savePicture(driver, "registro-paciente-exitoso")
  );
};

export const testVerListaPacientes = async (
  driver,
  addToReport,
  reportFileDir
) => {
  await driver.sleep(4000);
  addToReport(
    "Validacion ver lista de pacientes",
    true,
    reportFileDir,
    await savePicture(driver, "ver-lista-de-pacientes")
  );
};

export const testSelectPacienteEditar = async (
  driver,
  addToReport,
  reportFileDir
) => {
  await driver.sleep(2000);
  await driver.findElement(By.id("btnEdit")).click();
  await driver.sleep(4000);

  addToReport(
    "Validacion seleccionar paciente para editar",
    true,
    reportFileDir,
    await savePicture(driver, "seleccionar-paciente-editar")
  );
};

export const testEditarPacienteFallido = async (
  driver,
  addToReport,
  reportFileDir
) => {
  await driver.sleep(2000);
  await driver.findElement(By.id("name")).clear();
  await driver.findElement(By.id("caretaker")).clear();
  await driver.sleep(3000);
  await driver.findElement(By.id("btnSubmit")).click();
  await driver.sleep(3000);

  addToReport(
    "Validacion editar paciente fallido",
    true,
    reportFileDir,
    await savePicture(driver, "editar-paciente-fallido")
  );
};

export const testEditarPacienteExitoso = async (
  driver,
  addToReport,
  reportFileDir
) => {
  await driver.sleep(2000);
  await driver.findElement(By.id("name")).sendKeys("Liro");
  await driver.findElement(By.id("caretaker")).sendKeys("Pedro Ramirez");
  await driver.sleep(3000);
  await driver.findElement(By.id("btnSubmit")).click();
  await driver.sleep(3000);

  addToReport(
    "Validacion editar paciente exitoso",
    true,
    reportFileDir,
    await savePicture(driver, "editar-paciente-exitoso")
  );
};

export const testEliminarPAciente = async (
  driver,
  addToReport,
  reportFileDir
) => {
  await driver.sleep(2000);
  await driver.findElement(By.id("btnDelete")).click();
  await driver.sleep(4000);

  addToReport(
    "Validacion eliminar paciente",
    true,
    reportFileDir,
    await savePicture(driver, "eliminar-paciente")
  );
};
