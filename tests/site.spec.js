import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
const paths=['','/about','/experience','/education','/projects','/skills','/contact','/resume']
for(const width of [390,1440])test('Routes and keyboard at '+width, async({page})=>{
 test.setTimeout(120000)
 await page.setViewportSize({width,height:900})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.route('https://fonts.**',r=>r.abort())
 for(const path of paths){
  await page.goto('/en'+path)
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://devanshbuilds.vercel.app/en'+path)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  for(const href of await page.locator('a[href^="/"]').evaluateAll(as=>as.map(a=>a.getAttribute('href'))))expect(paths.map(p=>'/en'+p)).toContain(href)
  if(path==='/projects'){
   for(const summary of await page.locator('summary').all())await summary.press('Enter')
   await expect(page.locator('details[open]')).toHaveCount(2)
   await page.getByRole('button',{name:'BACKEND'}).click()
   await expect(page.locator('main')).toContainText('Spring Boot Blog API')
  }
  if(width===1440){
   await page.evaluate(()=>Promise.all(document.getAnimations().filter(a=>a.effect.getTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{}))))
   const {violations}=await new AxeBuilder({page}).analyze()
   const blockers=violations.filter(v=>['critical','serious'].includes(v.impact))
   for(const v of violations)console.log(path,v.id,v.nodes.map(n=>n.target).slice(0,5))
   expect.soft(blockers.map(v=>v.id)).toEqual([])
  }
 }
 await expect(page.locator('main a[href^="mailto:"]')).toHaveCount(3)
 await page.locator('.theme-toggle').press('Enter')
 await page.reload()
 await expect(page.locator('html')).toHaveAttribute('data-theme','dark')
 for(const code of ['FR','DE','ES','EN']){
  await page.locator('.language-trigger').press('Enter')
  await page.locator('.language-option').filter({hasText:code}).first().press('Enter')
  await expect(page.locator('html')).toHaveAttribute('lang',code.toLowerCase())
 }
 if(width===390)await page.locator('.menu-toggle').press('Enter')
 await page.locator('nav a[href="/en/projects"]').press('Enter')
 await expect(page.locator('summary')).toHaveCount(2)
 expect(errors).toEqual([])
})
