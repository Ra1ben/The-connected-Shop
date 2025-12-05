import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { searchData } from '../utils/searchData'


test.describe ('Check product', () => {
    let homePage: HomePage
    let productPage: ProductPage


    test.beforeEach(async({page}) => {
        homePage = new HomePage (page)
        productPage = new ProductPage (page)
        await homePage.openSite()
        await homePage.verifyUrl()
        await homePage.verifyTitle()
    })

    test('Check Product', async({page}) => {
        await productPage.verifyPersonalLink()
        await productPage.verifyTitle(searchData.nameTitle)
    })

    test('Check products', async({page}) => {
        await productPage.verifyProductOne(searchData.productNameOne)
        await productPage.verifyProductTwo(searchData.productNameTwo)
        await productPage.verifyProductThird(searchData.productNameThird)
        await productPage.verifyProductFour(searchData.productNameFour)
    })

})