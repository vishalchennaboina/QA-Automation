require("dotenv").config({ path: "./config/.env.example" });

const { Builder, By, until } = require("selenium-webdriver");

const logger = require("../utils/logger");

(async function learnerJourney() {

let driver = await new Builder().forBrowser("chrome").build();

try {

logger.logInfo("Starting Selenium automation test");

logger.logAction("Opening application");

await driver.get(process.env.BASE_URL);

await driver.sleep(3000);


// LOGIN

logger.logAction("Clicking Sign In");

let signIn = await driver.findElement(By.xpath("//a[contains(text(),'Sign in')]"));
await signIn.click();

await driver.sleep(2000);

await driver.wait(until.elementLocated(By.id("email")),10000);

logger.logAction("Entering login credentials");

await driver.findElement(By.id("email"))
.sendKeys(process.env.LOGIN_EMAIL);

await driver.findElement(By.id("password"))
.sendKeys(process.env.LOGIN_PASSWORD);

await driver.sleep(2000);

await driver.findElement(By.xpath("//button[contains(text(),'Login')]"))
.click();

logger.logPass("Login completed");

await driver.sleep(3000);


// SEARCH

logger.logAction("Searching product");

let searchBox = await driver.findElement(By.css("input"));
await searchBox.sendKeys(process.env.SEARCH_KEYWORD);

await driver.sleep(2000);

let searchBtn = await driver.findElement(By.xpath("//button[contains(text(),'Search')]"));
await searchBtn.click();

logger.logPass("Search executed");

await driver.sleep(3000);


// OPEN PRODUCT

logger.logAction("Opening product page");

await driver.wait(until.elementLocated(By.partialLinkText("Pliers")),10000);

await driver.findElement(By.partialLinkText("Pliers")).click();

logger.logPass("Product page opened");

await driver.sleep(3000);


// ADD TO CART

logger.logAction("Adding product to cart");

await driver.wait(
until.elementLocated(By.xpath("//button[contains(text(),'Add to cart')]")),
10000
);

await driver.findElement(By.xpath("//button[contains(text(),'Add to cart')]")).click();

logger.logPass("Product added to cart");

await driver.sleep(3000);


// ASSERT CART

logger.logAction("Checking cart count");

let cartBadge = await driver.wait(
until.elementLocated(By.css(".badge")),
10000
);

let count = await cartBadge.getText();

logger.logInfo(`Cart count = ${count}`);

if(count === "1"){

logger.logPass("Cart updated correctly");

}else{

throw new Error("Cart count incorrect");

}

logger.logInfo("Automation test completed successfully");

} catch(error){

logger.logError(error);

} finally{

await driver.quit();

}

})();