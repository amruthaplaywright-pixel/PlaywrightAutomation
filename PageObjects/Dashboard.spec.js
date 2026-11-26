class Dashboard{



    constructor(page){
         this.page = page
        this.products =  page.locator('.inventory_item_description');
        this.ProductsText =  page.locator('.inventory_item_label a');
        this.Addtoart = page.locator('.shopping_cart_link');
        this.label = page.locator('.inventory_item_label a').first();
        this.cartbutton = page.getByText('Checkout');

    }
async SearchProduct(ProductName)
{
       await this.label.waitFor();
  const title = await this.ProductsText.allTextContents();
  console.log(title);
  const count = await this.products.count();
     console.log(count);
  for(let i=0; i<count; ++i){

      if ( await this.products.nth(i).locator('.inventory_item_label a').textContent() === ProductName){

        await this.products.nth(i).getByText('Add to cart').click();
        break;
      }
  }

}

async navigatetocart(){

    await this.Addtoart.click();
}
async verifycart(){
    
      await this.cartbutton.click();
}
}
module.exports = {Dashboard};