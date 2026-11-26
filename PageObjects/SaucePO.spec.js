class Loginusers{

constructor(page)
{
   this.page = page;
  this.username = page.getByPlaceholder('Username');
  this.password = page.getByPlaceholder('Password');
  this.login = page.locator("#login-button");
   this.homepage = page.getByText('Swag Labs');
}

async goto()
{
    await this.page.goto("https://www.saucedemo.com/");
}
async Validuser(username,password)
{
   await this.username.fill(username);
   await this.password.fill(password);
   await this.login.click();
   await this.homepage.toBeVisible();
}}

module.exports= {Loginusers};