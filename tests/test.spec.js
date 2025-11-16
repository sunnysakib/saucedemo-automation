const { test, expect } = require('@playwright/test');

test('User logs in, adds product to cart, verifies it, and logs out', async ({ page }) => {
  
  // Navigate to Link
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');


  // Verify login success (Products page loads)
  await expect(page.locator('.title')).toHaveText('Products');


  // Get product name
  const firstProduct = page.locator('.inventory_item_name').first();
  const productName = await firstProduct.textContent();

  // Add first product to cart
  await page.locator('.btn_inventory').first().click();

  // Go to cart
  await page.click('.shopping_cart_link');

  // Verify product name in cart
  const cartProductName = await page.locator('.inventory_item_name').textContent();
  await expect(cartProductName).toBe(productName);

  // Logout
  await page.click('#react-burger-menu-btn');
  await page.click('#logout_sidebar_link');

  // Returned to login page
  await expect(page.locator('#login-button')).toBeVisible();
});
