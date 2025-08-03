import { Builder, Browser } from "selenium-webdriver";

import {
  addToReport,
  finalizarReporte,
  initReportFile,
} from "./utils/utils.js";

import {
  testRegistroExitoso,
  testRegistroFallido,
} from "./test/registroTest.js";
import { testLoginCorrecto, testLoginFallido } from "./test/logInTest.js";
import {
  testEditarPacienteExitoso,
  testEditarPacienteFallido,
  testEliminarPAciente,
  testRegistroPacienteExitoso,
  testRegistroPacienteFallido,
  testSelectPacienteEditar,
  testVerListaPacientes,
} from "./test/pacienteTest.js";

(async function example() {
  const reportFileDir = initReportFile();
  let driver = await new Builder().forBrowser(Browser.CHROME).build();
  try {
    await testRegistroFallido(driver, addToReport, reportFileDir);

    await driver.sleep(2000);

    await testRegistroExitoso(driver, addToReport, reportFileDir);

    await driver.sleep(2000);

    await testLoginFallido(driver, addToReport, reportFileDir);

    await driver.sleep(2000);

    await testLoginCorrecto(driver, addToReport, reportFileDir);

    await testRegistroPacienteFallido(driver, addToReport, reportFileDir);

    await testRegistroPacienteExitoso(driver, addToReport, reportFileDir);

    await testVerListaPacientes(driver, addToReport, reportFileDir);

    await testSelectPacienteEditar(driver, addToReport, reportFileDir);

    await testEditarPacienteFallido(driver, addToReport, reportFileDir);

    await testEditarPacienteExitoso(driver, addToReport, reportFileDir);

    await testEliminarPAciente(driver, addToReport, reportFileDir);
  } catch (error) {
    console.log("Error durante la prueba:", error);
    await savePicture(driver, "error");
  } finally {
    console.log("Reporte finalizado");
    finalizarReporte(reportFileDir);
    await driver.quit();
  }
})();
