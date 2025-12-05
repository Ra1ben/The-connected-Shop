import { Page, expect, Locator} from '@playwright/test';
import { searchData } from '../utils/searchData'

export class Search {
    readonly page: Page
    readonly searchInput: Locator
    readonly firstNameProduct: Locator
    readonly searchProduct: Locator
    readonly searchResult: Locator
    readonly cardResult: Locator
    readonly alert: Locator
    
    constructor (page: Page){
        this.page = page
        this.searchInput = page.locator('#Search-In-Inline')
        this.firstNameProduct = page.locator('.predictive-search__item__title').first()
        this.searchProduct = page.locator('.predictive-search__header').first()
        this.searchResult = page.locator('#Search-In-Template')
        this.cardResult = page.locator('.card__heading__product-title').nth(1)

        this.searchProduct = page.locator('a[role="option"]')
        //this.searchFalseResult = page.locator('#Search-In-Template')
        this.alert = page.locator('p.alert.alert--warning')
    }

    async searchInputFound(value: string) {
        //const nameSearch = 'Smart Door Lock Slim'
        
        await this.searchInput.fill(value)
        await expect(this.searchInput).toHaveValue(value)
        await expect(this.firstNameProduct).toHaveText(value)
        await this.searchProduct.click()
        await expect(this.searchResult).toHaveAttribute('value', value)
        await expect(this.cardResult).toHaveText(value)
    }

    async wrongSearchInputFound(value: string) {
        //const wrongNameSearch = 'Wrong text'
        //const alertText = ('No results found for “Wrong text”. Check the spelling or use a different word or phrase.')

        await this.searchInput.fill(value)
        await expect(this.searchInput).toHaveValue(value)
        await this.searchProduct.click()
        await expect(this.searchResult).toHaveAttribute('value', value)
        await expect(this.alert).toHaveText(searchData.alertText)
    }

}