const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4173'

async function verify(browser, width, colorScheme) {
  const context = await browser.newContext({
    viewport: { width, height: width === 390 ? 844 : 900 },
    colorScheme,
    permissions: ['clipboard-read', 'clipboard-write']
  })
  try {
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text())
    })
    async function visit(path) {
      const response = await page.goto(base + path)
      assert.equal(response.status(), 200, path)
      assert.equal(await page.getByRole('main').count(), 1, path)
      await page.waitForFunction(() => {
        const app = document.querySelector('#__nuxt')?.__vue_app__
        return app && !app.config.globalProperties.$nuxt?.isHydrating
      })
    }
    await page.route(/https:\/\/api\.(iconify\.design|simplesvg\.com|unisvg\.com)\//, route => route.abort())
    await visit('/')
    for (const name of ['lucide:radar', 'lucide:git-commit-horizontal', 'lucide:notebook-pen', 'simple-icons:vercel', 'simple-icons:linear', 'simple-icons:supabase', 'simple-icons:stripe']) {
      await page.waitForFunction(name => {
        const match = document.getElementsByClassName('i-' + name)[0]
        return match && getComputedStyle(match).maskImage !== 'none'
      }, name)
    }
    const clone = page.getByRole('button', { name: 'Скопировать команду' })
    const command = clone.locator('..').locator('code')
    await command.scrollIntoViewIfNeeded()
    const [textBox, buttonBox] = await Promise.all([command.boundingBox(), clone.boundingBox()])
    assert.ok(textBox && buttonBox && textBox.x + textBox.width <= buttonBox.x)
    assert.equal(await page.locator('html').getAttribute('lang'), 'ru')
    assert.match(await page.title(), /Пульс/)
    assert.match(await page.locator('h1').innerText(), /Сигналы системы/)
    const theme = page.getByRole('button', { name: /Переключить на (?:тёмную|светлую) тему/ }).first()
    if (await page.locator('html').evaluate(el => el.classList.contains('dark')) !== (colorScheme === 'dark')) {
      await theme.focus()
      await page.keyboard.press('Enter')
    }
    await page.waitForFunction(value => document.documentElement.classList.contains(value), colorScheme)
    if (width === 390) {
      const toggle = page.getByRole('button', { name: 'Открыть навигацию' })
      await toggle.focus()
      await page.keyboard.press('Enter')
      const drawer = page.getByRole('dialog')
      await drawer.waitFor()
      await page.keyboard.press('Escape')
      await drawer.waitFor({ state: 'detached' })
      assert.ok(await toggle.evaluate(el => el === document.activeElement))
      await toggle.click()
      await drawer.waitFor()
      await page.setViewportSize({ width: 1440, height: 900 })
      await drawer.waitFor({ state: 'detached' })
      await page.getByRole('link', { name: 'Открыть демо', exact: true }).click({ trial: true })
      await page.setViewportSize({ width, height: 844 })
    }
    await page.getByRole('link', { name: 'Открыть демо', exact: true }).click()
    await page.waitForURL('**/#features')
    assert.equal(await page.locator('#features [data-slot=title]').count(), 7)
    await page.getByRole('button', { name: 'Скопировать команду' }).click()
    await page.getByRole('button', { name: 'Скопировано' }).waitFor()
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'git clone --branch main https://github.com/bx-shef/b24-ui-template-landing.git')
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    await page.keyboard.press('Tab')
    assert.ok(await page.evaluate(() => document.activeElement !== document.body))
    await page.getByRole('button', { name: 'Шаблоны', exact: true }).click()
    const current = page.getByRole('menuitemcheckbox', { name: 'Посадочная' })
    assert.equal(await current.getAttribute('aria-checked'), 'true')
    assert.equal(await page.getByRole('menuitem').count(), 12)
    assert.equal(await page.getByRole('menuitem', { name: 'Портфолио · Nuxt UI' }).getAttribute('href'), 'https://portfolio-template.nuxt.dev/')
    assert.equal(await page.getByRole('menuitem', { name: 'Журнал изменений · Nuxt UI' }).getAttribute('href'), 'https://changelog-template.nuxt.dev/')
    await page.keyboard.press('Escape')
    await visit('/offers?segment=existing#conditions')
    assert.equal(await page.getByRole('tab', { name: 'Уже заказывали' }).getAttribute('aria-selected'), 'true')
    await page.getByRole('link', { name: 'Выбрать «Полный монтаж»' }).click()
    await page.getByRole('textbox').fill('demo@example.org')
    await page.getByRole('button', { name: 'Отправить заявку' }).click()
    await page.getByRole('status').filter({ hasText: 'Полный монтаж' }).waitFor()
    await visit('/project')
    await page.getByRole('tab', { name: 'Прямая' }).click()
    await page.getByRole('spinbutton').fill('410')
    await page.getByRole('button', { name: 'Скопировать спецификацию' }).click()
    assert.match(await page.evaluate(() => navigator.clipboard.readText()), /Прямая кухня.*410 см/)
    const submit = page.getByRole('button', { name: 'Отправить заявку' })
    await submit.click()
    await page.getByRole('alert').filter({ hasText: 'Введите адрес электронной почты' }).waitFor()
    await page.getByRole('textbox').fill('user@')
    await submit.click()
    await page.getByRole('alert').filter({ hasText: 'Введите адрес в формате' }).waitFor()
    await page.getByRole('textbox').fill('demo@example.org')
    await submit.click()
    await page.getByRole('status').filter({ hasText: /заявка на замер принята.*410 см/ }).waitFor()
    await visit('/renovation')
    assert.match(await page.locator('h1').innerText(), /Ремонт с понятной сметой/)
    await page.getByRole('radio', { name: /Обновить/ }).check()
    await page.getByRole('spinbutton').fill('40')
    await page.getByRole('spinbutton').press('Tab')
    await page.locator('output').filter({ hasText: /3\s400\s*BYN/ }).waitFor()
    assert.equal(await page.locator('#comparison img').count(), 2)
    await page.getByRole('button', { name: 'Показать после' }).click()
    assert.equal(await page.getByRole('slider', { name: 'Граница сравнения' }).inputValue(), '0')
    await page.locator('#request').getByRole('textbox').fill('demo@example.org')
    await page.getByRole('button', { name: 'Отправить тестовую заявку' }).click()
    await page.getByRole('status').filter({ hasText: /Обновить.*40 м²/ }).waitFor()
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    assert.ok(await page.evaluate(() => [...document.images].every(img => img.complete && img.naturalWidth > 0 || img.loading === 'lazy')))
    await page.getByRole('button', { name: 'Шаблоны', exact: true }).click()
    await page.getByRole('menuitemcheckbox', { name: 'Посадочная' }).click()
    await page.waitForURL(base + '/')
    assert.deepEqual(errors, [])
    console.log('PASS', width, colorScheme)
  } finally {
    await context.close()
  }
}

async function verifyWidths(browser) {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  try {
    for (const path of ['/', '/project', '/offers', '/renovation']) {
      await page.goto(base + path)
      for (const dark of [false, true]) {
        const root = page.locator('html')
        if (await root.evaluate(el => el.classList.contains('dark')) !== dark) {
          await page.getByRole('button', { name: /Переключить на/ }).first().click()
        }
        await page.waitForFunction(value => document.documentElement.classList.contains('dark') === value, dark)
        for (const width of [320, 360, 390, 430, 767, 768, 1024, 1440]) {
          await page.setViewportSize({ width, height: 900 })
          const contentWidth = await root.evaluate(el => el.scrollWidth)
          assert.ok(contentWidth <= width, path + ' at ' + width + 'px: ' + contentWidth)
        }
      }
    }
  } finally {
    await page.close()
  }
}

async function verifyMissingPage(browser, colorScheme) {
  const page = await browser.newPage({ colorScheme })
  try {
    const response = await page.goto(base + '/audit-missing-route')
    assert.equal(response.status(), 404)
    await page.getByRole('heading', { name: 'Страница не найдена', exact: true }).waitFor()
    // Landing defaults to dark even when the system uses light mode.
    await page.locator('html.dark').waitFor()

    const preference = colorScheme === 'light' ? 'dark' : 'light'
    await page.evaluate(theme => localStorage.setItem('landing-color-scheme', theme), preference)
    assert.equal((await page.reload()).status(), 404)
    await page.locator('html.' + preference).waitFor()
    await page.getByRole('link', { name: 'На главную', exact: true }).click()
    await page.waitForURL(base + '/')
    await page.locator('html.' + preference).waitFor()
  } finally {
    await page.close()
  }
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    for (const theme of ['light', 'dark']) await verifyMissingPage(browser, theme)
    await verifyWidths(browser)
    for (const width of [390, 1440]) {
      for (const theme of ['light', 'dark']) await verify(browser, width, theme)
    }
  } finally {
    await browser.close()
  }
}

run().catch(error => { console.error(error); process.exitCode = 1 })
