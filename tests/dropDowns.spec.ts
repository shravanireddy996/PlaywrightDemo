import {test, expect, chromium, Browser, Page, Locator} from '@playwright/test';

// test('Selecting dropdowns', async()=>{
//     const browser:Browser= await chromium.launch();
//     const context= await browser.newContext();
//     let page: Page=await context.newPage();

//     await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
//     await page.waitForLoadState();

//     await page.locator('input#autocomplete').fill('chi');
//     await page.locator('li.ui-menu-item').first().waitFor();
//     const options:string[]=await page.locator('li.ui-menu-item div.ui-menu-item-wrapper').allTextContents()

//     console.log(options);

//     for(let i=0;i<=options.length;i++){

//         //let text= options.nth(i).textContext();
//         if(options[i]?.trim()==='China'){
//             await page.locator('li.ui-menu-item div.ui-menu-item-wrapper').nth(i).click();
//             break;
//         }

//     }
//     await expect(page.locator('input#autocomplete')).toHaveValue('China');

// })






test('Autosuggestions dropdowns', async()=>{
    const browser= await chromium.launch();
    const context=await browser.newContext();
    let page=await context.newPage();

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await page.waitForLoadState();
    let searchInputlocator='input#autocomplete';
    let listmenulocator ='li.ui-menu-item div.ui-menu-item-wrapper'

    //await AutoAuggestionDropdowns(page,'ind',searchInputlocator,listmenulocator,'India');
    await sectectiondropdowns(page, 'ind', searchInputlocator,listmenulocator,'India');

})

 export async function sectectiondropdowns(
    page:Page,
    searchInput: string,
    searchInputlocator: string,
    listmenulocator: string,
    optionvalue: string
 ){
    await page.locator(searchInputlocator).fill(searchInput);
    await page.locator(listmenulocator).first().waitFor();
    let options= await page.locator(listmenulocator).allTextContents();

    console.log("list of items: ",options);
    for(let i=0; i<options.length;i++){
        if(options[i]?.trim()===optionvalue){
            await page.locator(listmenulocator).nth(i).click();
            break;
        }
    }
    await expect(page.locator(searchInputlocator)).toHaveValue(optionvalue);
}



export async function AutoAuggestionDropdowns(
    page: Page,
    searchInput: string,
    searchInputlocator: string,
    listmenulocator: string,
    optionvalue: string
){
    await page.locator(searchInputlocator).fill(searchInput);
    await page.locator(listmenulocator).first().waitFor();
  

    await page.locator(listmenulocator, { hasText: optionvalue}).click();
    await expect(page.locator(searchInputlocator)).toHaveValue(optionvalue);
}

