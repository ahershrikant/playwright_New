 
 class Base {
   constructor() {
     this.baseUrl = 'https://https://www.saucedemo.com';

   }
   async visitHomePage() {
    await this.navigate(this.baseUrl);
   }
 }

    export default Base;
   