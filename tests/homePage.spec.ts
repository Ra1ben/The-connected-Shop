import { test, expect } from '@playwright/test';

test.describe.serial ('Перевірка елементів головної сторінки', () => {

    test('Перевірка відкриття сторінки та його title', async({page}) => {
        await page.goto('/')
        await expect(page).toHaveURL('/');
        await expect(page).toHaveTitle('The Connected Shop - Smart Locks, Smart Sensors, Smart Home & Office');
    })
    test.skip('Перевірка наявності logo', async({page}) => {
        await page.goto('/')
        const logolink = page.locator('a.header__heading-link')
        await expect(logolink).toBeVisible()
        await expect(logolink).toHaveAttribute('href', '/')
        
    })
    test('Перевірка наявності пошуку', async({page}) => {
        await page.goto('/')
        const search = page.locator('#Search-In-Inline')
        await expect(search).toBeVisible()
        await expect(search).toHaveAttribute('name', 'q')
        await expect(search).toHaveAttribute('placeholder', 'Search')

        const searchButton = page.locator('.search__button').first()
        await expect(searchButton).toBeVisible()
        await expect(searchButton).toHaveAttribute('aria-label', 'Search')

        const searchLogo = page.locator('svg.icon').first()
        await expect(searchLogo).toHaveAttribute('role', 'presentation')
    })
    test.skip('Перевірка наявності Аватару', async({page}) => {
        await page.goto('/')
        const avatar = page.locator('a.header__icon--account:visible')
        await expect(avatar).toBeVisible()
        await expect(avatar).toHaveAttribute('href', 'https://theconnectedshop.com/customer_authentication/redirect?locale=en&region_country=UA')

        const avatarLogo = page.locator('svg.icon-account:visible')
        await expect(avatarLogo).toBeVisible()
    })
    test.skip('Перевірка наявності Телефону', async({page}) => {
        await page.goto('/')
        const phone = page.locator('a.header__customer-support-region__button:visible')
        await expect(phone).toBeVisible()
        await expect(phone).toHaveAttribute('href', 'tel:(305) 330-3424')

        const phoneLogo = page.locator('svg.icon-support-region:visible')
        await expect(phoneLogo).toBeVisible()
    })
    test.skip('Перевірка наявності Корзини', async({page}) => {
        await page.goto('/')
        const cart = page.locator('#cart-icon-bubble')
        await expect(cart).toBeVisible()
        await expect(cart).toHaveAttribute('href', '/cart')
        await expect(cart).toHaveAttribute('role', 'button')

        const cartLogo = page.locator('svg.icon-open-state:visible').first()
        await expect(cartLogo).toBeVisible()
    })
    
    test.beforeEach(async({page}) => {
        await page.goto('/')
        await expect(page).toHaveURL('/');
        await expect(page).toHaveTitle('The Connected Shop - Smart Locks, Smart Sensors, Smart Home & Office');
    })

    test('Перевірка пошуку існуючого товару', async({page}) => {
        
        const searchInput = page.locator('#Search-In-Inline')
        const nameSearch = 'Smart Door Lock Slim'
        const firstNameProduct = page.locator('.predictive-search__item__title').first()
        const searchProduct = page.locator('.predictive-search__header').first()
        const searchTrueResult = page.locator('#Search-In-Template')
        const cardResult = page.locator('.card__heading__product-title').nth(1);
        
        await searchInput.fill(nameSearch)
        await expect(searchInput).toHaveValue(nameSearch)
        await expect(firstNameProduct).toHaveText(nameSearch)
        await searchProduct.click()
        await expect(searchTrueResult).toHaveAttribute('value', nameSearch)
        await expect(cardResult).toHaveText(nameSearch)

    })

    test('Перевірка неіснуючого товару', async({page}) => {
        const searchInput = page.locator('#Search-In-Inline')
        const wrongNameSearch = 'Wrong text'
        const searchProduct = page.locator('a[role="option"]')
        const searchFalseResult = page.locator('#Search-In-Template')
        const alert = page.locator('p.alert.alert--warning')
        const alertText = ('No results found for “Wrong text”. Check the spelling or use a different word or phrase.')

        await searchInput.fill(wrongNameSearch)
        await expect(searchInput).toHaveValue(wrongNameSearch)
        await searchProduct.click()
        await expect(searchFalseResult).toHaveAttribute('value', wrongNameSearch)
        await expect(alert).toHaveText(alertText)

    })

    test.afterEach(async({page}) => {
        await page.close()
    })
});