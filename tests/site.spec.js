import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
const paths=['','/about','/experience','/education','/projects','/skills','/contact','/resume']
for(const width of [390,768,1440])test('Routes and keyboard at '+width, async({page})=>{
 test.setTimeout(120000)
 await page.setViewportSize({width,height:900})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await page.route('https://fonts.googleapis.com/**',r=>r.fulfill({status:200,contentType:'text/css',body:''}))
 for(const path of paths){
  await page.goto('/en'+path)
  await expect(page.locator('h1')).toBeVisible()
  if(path===''){
   await expect(page.locator('.hero-actions a')).toHaveCount(2)
   await expect(page.locator('.hero-actions a[href="/en/resume"]')).toHaveCount(0)
   await expect(page.locator('nav a[href="/en/resume"]')).toHaveCount(1)
  }
  if(path===''||path==='/experience')await expect(page.locator('main')).toContainText('28 March 2025')
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content','https://devanshbuilds.vercel.app/en'+path)
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://devanshbuilds.vercel.app/en'+path)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  for(const href of await page.locator('a[href^="/"]').evaluateAll(as=>as.map(a=>a.getAttribute('href'))))expect(paths.map(p=>'/en'+p)).toContain(href)
  if(path==='/projects'){
   for(const url of ['https://resilience-lab-site.vercel.app/','https://lunelleskincare.vercel.app/','https://crimealert-platform.vercel.app/'])await expect(page.locator('main a[href="'+url+'"]')).toBeVisible()
   for(const summary of await page.locator('summary').all())await summary.press('Enter')
   await expect(page.locator('details[open]')).toHaveCount(3)
   for(const name of ['resilience-lab','lunelle-skincare','crimealert-platform'])await expect(page.locator('main a[href="https://github.com/codewithdevanshh/'+name+'"]')).toHaveCount(0)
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
 if(await page.locator('.menu-toggle').isVisible())await page.locator('.menu-toggle').press('Enter')
 await page.locator('nav a[href="/en/projects"]').press('Enter')
 await expect(page.locator('summary')).toHaveCount(3)
 expect(errors).toEqual([])
})

import {readFileSync} from 'node:fs'
import {routeSeo} from '../src/routes.mjs'
test('Each route ships matching metadata before JavaScript executes',()=>{
 const config=JSON.parse(readFileSync('vercel.json','utf8'))
 const sitemap=readFileSync('dist/sitemap.xml','utf8')
 for(const [path,meta] of Object.entries(routeSeo)){
  const dest=path==='/en'?'/index.html':config.rewrites.find(r=>r.source===path).destination
  const html=readFileSync('dist'+dest,'utf8')
  const url='https://devanshbuilds.vercel.app'+path
  expect(html).toContain('<title>'+meta.title.replaceAll('&','&amp;')+'</title>')
  expect(html).toContain('rel="canonical" href="'+url+'"')
  expect(html).toContain('property="og:url" content="'+url+'"')
  expect(html).toContain('property="og:image" content="https://devanshbuilds.vercel.app/portfolio.jpg"')
  expect(sitemap).toContain('<loc>'+url+'</loc>')
 }
 expect(readFileSync('dist/portfolio.jpg').length).toBeGreaterThan(0)
})

for(const width of [390,768,1440])test('Project galleries at '+width,async({page})=>{
 test.setTimeout(120000)
 await page.setViewportSize({width,height:850})
 await page.route('https://fonts.googleapis.com/**',r=>r.fulfill({status:200,contentType:'text/css',body:''}))
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await page.goto('/en/projects')
 const covers=page.locator('.shot-cover')
 await expect(covers).toHaveCount(3)
 const dialog=page.getByRole('dialog')
 for(const [i,count] of [4,3,3].entries()){
  const cover=covers.nth(i)
  await cover.scrollIntoViewIfNeeded()
  await cover.locator('img').evaluate(img=>img.decode())
  await cover.press('Enter')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('button',{name:'Zoom in'})).toBeFocused()
  for(let j=0;j<count;j++){
   await expect(dialog.locator('[aria-live]')).toContainText((j+1)+' / '+count)
   await expect(dialog.locator('img')).toHaveJSProperty('naturalWidth',1440)
   expect(await dialog.locator('img').evaluate(async img=>{await img.decode();return img.naturalWidth})).toBe(1440)
   await page.keyboard.press('ArrowRight')
  }
  await page.keyboard.press('ArrowLeft')
  await expect(dialog.locator('[aria-live]')).toContainText(count+' / '+count)
  await dialog.getByRole('button',{name:'Next screenshot'}).click()
  await dialog.getByRole('button',{name:'Zoom in'}).click()
  expect(await dialog.locator('.shot-stage').evaluate(el=>el.scrollWidth>el.clientWidth)).toBeTruthy()
  await dialog.getByRole('button',{name:'Fit image'}).click()
  if(width===1440&&i===0){
   const result=await new AxeBuilder({page}).analyze()
   expect(result.violations.filter(v=>['critical','serious'].includes(v.impact)).map(v=>v.id)).toEqual([])
  }
  await page.keyboard.press('Escape')
  await expect(cover).toBeFocused()
  await page.locator('.theme-toggle').click()
  await cover.click()
  await dialog.getByRole('button',{name:'Close gallery'}).click()
  await expect(dialog).toHaveCount(0)
 }
 expect(errors).toEqual([])
})
