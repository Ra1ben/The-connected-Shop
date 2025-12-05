import { Page, expect, Locator } from '@playwright/test';

export class Header {
    readonly page: Page;
    readonly logolink: Locator;
    readonly search: Locator;
    readonly searchButton: Locator;
    readonly searchLogo: Locator;
    readonly avatar: Locator;
    readonly avatarLogo: Locator;
    readonly phone: Locator;
    readonly phoneLogo: Locator;
    readonly cart: Locator;
    readonly cartLogo: Locator;

    constructor (page: Page){
        this.page = page
        this.logolink = page.locator('a.header__heading-link')
        this.search = page.locator('#Search-In-Inline')
        this.searchButton = page.locator('.search__button').first()
        this.searchLogo = page.locator('svg.icon').first()
        this.avatar = page.locator('a.header__icon--account:visible')
        this.avatarLogo = page.locator('svg.icon-account:visible')
        this.phone = page.locator('a.header__customer-support-region__button:visible')
        this.phoneLogo = page.locator('svg.icon-support-region:visible')
        this.cart = page.locator('#cart-icon-bubble')
        this.cartLogo = page.locator('svg.icon-open-state:visible')
    }
    
    
    async verifyLogoLink() {
        await expect(this.logolink).toBeVisible()
        await expect(this.logolink).toHaveAttribute('href', '/')
    }
    async verifySearch() {
        await expect(this.search).toBeVisible()
        await expect(this.search).toHaveAttribute('name', 'q')
        await expect(this.search).toHaveAttribute('placeholder', 'Search')
    }
    async verifyButton() {
        await expect(this.searchButton).toBeVisible()
        await expect(this.searchButton).toHaveAttribute('aria-label', 'Search')
    }
    async verifyLogo() {
        await expect(this.searchLogo).toHaveAttribute('role', 'presentation')
    }
    async verifyAvatar() {
        await expect(this.avatar).toBeVisible()
        await expect(this.avatar).toHaveAttribute('href', 'https://theconnectedshop.com/customer_authentication/redirect?locale=en&region_country=UA')
    }
    async verifyAvatarLogo() {
        await expect(this.avatarLogo).toBeVisible()
    }
    async verifyPhone() {
        await expect(this.phone).toBeVisible()
        await expect(this.phone).toHaveAttribute('href', 'tel:(305) 330-3424')
    }
    async verifyPhoneLogo() {
        await expect(this.phoneLogo).toBeVisible()
    }
    async verifyCart() {
        await expect(this.cart).toBeVisible()
        await expect(this.cart).toHaveAttribute('href', '/cart')
        await expect(this.cart).toHaveAttribute('role', 'button')
    }
    async verifyCartLogo() {
        await expect(this.cartLogo).toBeVisible()
    }
}