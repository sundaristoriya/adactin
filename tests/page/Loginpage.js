class Loginpage{
    constructor(page){
        this.page = page;
        this.Username = page.locator('//input[@name="username"]');
        this.password = page.locator('//input[@id="password]');
        this.btn = page.locator('//input[@type="Submit"]');
    }
    async vistUrl(){
        await this.page.goto('https://adactinhotelapp.com/index.php');

    }
    async enterUsername(){
        await this.Username.fill('SundarMunuswamy');
    }
    async enterPassword(){
        await this.password.fill('Sundar@123');
    }
    async buttonclick(){
        await this.btn.click();
    }

}