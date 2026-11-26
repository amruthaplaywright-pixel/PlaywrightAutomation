class QaLogins{

   constructor(page){

    this.page = page;
    this.Qaemail = page.getByPlaceholder('Enter email - insert admin@admin.com');
    this.Qapwd = page.getByPlaceholder('Enter Password - insert admin123');
    this.Qalogin = page.locator('#submitLoginBtn');

   }
async Qagoto(){
    await this.page.goto("https://qa-practice.razvanvancea.ro/auth_ecommerce.html");
}


async QaValidusers(email,password){
    await this.Qaemail.fill(email);
    await this.Qapwd.fill(password);
    await this.Qalogin.click();


}


}
module.exports = {QaLogins};