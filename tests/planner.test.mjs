import { test } from 'node:test'
import assert from 'node:assert/strict'
import { recommendedPlans } from '../src/industries/planner.js'
import { sectors, editions, wordsFor, routes } from '../src/industries/copy.mjs'
import { sampleMarket } from './example.mjs'
import { storefront } from '../tools/finance.mjs'
import { calculate, packages, services } from '../pricing.mjs'

test('all industry plans have one base site or an explicit upgrade and no duplicate booking charge',()=>{
  const config=storefront({},sampleMarket).output
  for(const language of editions){
    const w=wordsFor(language)
    assert.equal(w.names.length,sectors.length)
    assert.equal(w.titles.length,routes.length)
    assert.equal(w.descriptions.length,routes.length)
    assert.equal(w.options.length,sectors.length-3)
  }
  for(const industry of [...sectors,'other']){
    for(const existing of [false,true]){
      for(const goal of ['enquiry','catalog','shop','booking']){
        const plans=recommendedPlans(existing,industry,goal,{seo:true,maintenance:true,languages:true})
        assert.equal(plans.length,3)
        for(const {site,items} of plans){
          const keys=Object.keys(items)
          assert.ok(keys.every(k=>services.includes(k)))
          assert.equal(keys.filter(k=>packages.includes(k)).length,existing?0:1)
          assert.equal(existing,site==='existing')
          if(goal==='booking')assert.equal((items.scheduling||0)+(items.bookingSystem||0),1)
          const [once,monthly]=calculate(items,config,5).groups
          assert.equal(monthly.count,2)
          assert.equal(once.deposit+once.balance,once.usd)
          assert.equal(monthly.deposit,null)
          assert.ok(once.usd>0)
        }
      }
    }
  }
})
test('new bookings include a site, monthly SEO stays separate, unknown prices stay unknown',()=>{
  const config=storefront({},sampleMarket).output
  const plans=recommendedPlans(false,'beauty','booking',{seo:true})
  const [once,monthly]=calculate(plans[1].items,config).groups
  assert.deepEqual([once.usd,once.deposit,monthly.usd],[48700,24350,10800])
  assert.equal(calculate(plans[1].items,storefront().output).groups[0].usd,null)
  const upgrades=recommendedPlans(true,'beauty','booking',{})
  assert.deepEqual(upgrades[0].items,{scheduling:1})
})
