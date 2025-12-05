import { Page, expect, Locator } from '@playwright/test';

export class ProductPage {
    readonly page: Page
    readonly personalLink: Locator
    readonly personalLinkButton: Locator
    readonly titleProduct: Locator
    readonly checkProductOne: Locator
    readonly checkProductTwo: Locator
    readonly checkProductThird: Locator
    readonly checkProductFour: Locator



    constructor (page: Page){
        this.page = page
        this.personalLink = page.locator('#Details-HeaderMenu-4')
        this.personalLinkButton = page.locator('summary.header__menu-item[data-href="/pages/personal"]')
        this.titleProduct = page.locator('h3.title__subtitle').first()

        this.checkProductOne = page.locator('#CardLink-template--19508649656561__0d643863-a71b-4567-a11d-0b5594aa5fae-7697747116273')
        this.checkProductTwo = page.locator('#CardLink-template--19508649656561__0d643863-a71b-4567-a11d-0b5594aa5fae-7496954740977')
        this.checkProductThird = page.locator('#CardLink-template--19508649656561__0d643863-a71b-4567-a11d-0b5594aa5fae-6198418636972')
        this.checkProductFour = page.locator('#CardLink-template--19508649656561__0d643863-a71b-4567-a11d-0b5594aa5fae-7697835491569')
    }

    async verifyPersonalLink() {
        await expect(this.personalLink).toBeVisible()
        await expect(this.personalLinkButton).toHaveAttribute('role', 'button')
        await this.personalLink.click()

    }

    async verifyTitle(value: string) {
        //const nameTitle = "Smart Door Locks"

        await expect(this.titleProduct).toHaveText(value)
    }

    async verifyProductOne(value: string) {
        //const productNameOne = 'Smart Door Lock Slim'

        await expect(this.checkProductOne).toHaveText(value)
        await expect(this.checkProductOne).toHaveAttribute('href', '/products/smart-door-lock-slim')
    }

    async verifyProductTwo(value: string) {
        //const productNameTwo = 'Smart Door Lock'

        await expect(this.checkProductTwo).toHaveText(value)
        await expect(this.checkProductTwo).toHaveAttribute('href', '/products/smart-door-lock')
    }

        async verifyProductThird(value: string) {
        //const productNameThird = 'Fingerprint Smart Door Lock'

        await expect(this.checkProductThird).toHaveText(value)
        await expect(this.checkProductThird).toHaveAttribute('href', '/products/fingerprint-door-lock')
    }

        async verifyProductFour(value: string) {
        //const productNameFour = 'Smart Door Lock Thin'

        await expect(this.checkProductFour).toHaveText(value)
        await expect(this.checkProductFour).toHaveAttribute('href', '/products/smart-door-lock-thin')
    }
}


