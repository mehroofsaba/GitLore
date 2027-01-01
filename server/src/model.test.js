import {test} from 'node:test'
import assert from 'node:assert/strict'
import {normalise} from './normalise.js'

const author = login => login ? {login} : null
const pullRequest = ({state='MERGED',createdAt='2026-01-01T00:00:00Z',mergedAt='2026-01-03T00:00:00Z',login='owner',reviews=[]}={}) => ({
  state, createdAt, mergedAt, author: author(login),
  reviews: {nodes: reviews}
})

test('summarises merged pull requests and ignores self-reviews', () => {
  const model = normalise({pullRequests:{nodes:[
    pullRequest({reviews:[{author:author('reviewer'),url:'https://example.test/1',submittedAt:'2026-01-02T00:00:00Z'},{author:author('owner'),url:'https://example.test/2',submittedAt:'2026-01-02T00:00:00Z'}]}),
    pullRequest({state:'CLOSED',mergedAt:null,login:'owner'})
  ]}})
  assert.equal(model.summary.medianDaysToMerge,2)
  assert.equal(model.summary.merged,1)
  assert.equal(model.summary.unmerged,1)
  assert.equal(model.reviews.length,1)
  assert.equal(model.reviews[0].from,'reviewer')
})

test('calculates the median correctly for an even number of merged pull requests', () => {
  const model = normalise({pullRequests:{nodes:[
    pullRequest({createdAt:'2026-01-01T00:00:00Z',mergedAt:'2026-01-02T00:00:00Z'}),
    pullRequest({createdAt:'2026-01-01T00:00:00Z',mergedAt:'2026-01-05T00:00:00Z'})
  ]}})
  assert.equal(model.summary.medianDaysToMerge,2.5)
})

test('returns a null merge median when no pull requests have merged', () => {
  const model = normalise({pullRequests:{nodes:[
    pullRequest({state:'OPEN',mergedAt:null}),
    pullRequest({state:'CLOSED',mergedAt:null})
  ]}})
  assert.equal(model.summary.medianDaysToMerge,null)
  assert.equal(model.summary.merged,0)
  assert.equal(model.summary.unmerged,1)
  assert.equal(model.summary.open,1)
})

test('handles an empty pull request history', () => {
  assert.deepEqual(normalise({pullRequests:{nodes:[]}}), {
    reviews:[],
    summary:{sampled:0,merged:0,unmerged:0,open:0,medianDaysToMerge:null}
  })
})

test('ignores reviews without an author instead of failing', () => {
  const model = normalise({pullRequests:{nodes:[
    pullRequest({reviews:[{author:null,url:'https://example.test/1',submittedAt:'2026-01-02T00:00:00Z'}]})
  ]}})
  assert.deepEqual(model.reviews,[])
})

