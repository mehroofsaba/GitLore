import {test} from 'node:test'
import assert from 'node:assert'
import {normalise} from './normalise.js'
test('summarises pull requests and ignores self-reviews',()=>{const a={login:'a'}
 const pr=(state,mergedAt,by)=>({state,mergedAt,createdAt:'2026-01-01T00:00:00Z',author:a,reviews:{nodes:[{author:{login:by}}]}})
 const m=normalise({pullRequests:{nodes:[pr('MERGED','2026-01-03T00:00:00Z','b'),pr('CLOSED',null,'a')]}})
 assert.equal(m.summary.medianDaysToMerge,2);assert.equal(m.summary.unmerged,1);assert.equal(m.reviews.length,1)})
