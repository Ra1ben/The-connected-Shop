import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { Header } from '../pages/Header';
import { Search } from '../pages/Search';
//import { searchData } from '../utils/searchData'
import searchData from '../utils/searchData.json'
test.describe ('Перевірка елементів головної сторінки', () => {

    let homePage: HomePage
    let header: Header
    let search: Search
    
    test.beforeEach(async({page}) => {
            homePage = new HomePage (page)
            header = new Header (page)
            search = new Search (page)
            await homePage.openSite()
    })

   test('Перевірка URL та Title', async({page}) => {
        await homePage.verifyUrl()
        homePage.verifyTitle()
   })
   
    test('Перевірка Header', async({page}) => {
        await header.verifyLogoLink()
        await header.verifySearch()
        await header.verifyButton()
        await header.verifyLogo()
        await header.verifyAvatar()
        await header.verifyAvatarLogo()
        await header.verifyPhone()
        await header.verifyPhoneLogo()
        await header.verifyCart()
        await header.verifyCartLogo()
    })

       test('Перевірка товару', async({page}) => {
        await search.searchInputFound(searchData.textToFill)
        await search.wrongSearchInputFound(searchData.wrongText)
   })

    test.afterEach(async({page}) => {
        await page.close()
    })
});