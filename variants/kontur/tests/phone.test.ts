import test from 'node:test';
import assert from 'node:assert/strict';
import {adjust,maxScale} from '../src/phone';
test('budget, pemulihan perlahan dan batas resolusi',()=>{
 let state={k:1,good:0};
 for(let i=0;i<10;i++)state=adjust(state.k,18,state.good);
 assert.equal(state.k,.6);
 for(let i=0;i<2;i++)state=adjust(state.k,30,state.good);
 assert.equal(state.k,.6);
 for(let i=0;i<45;i++)state=adjust(state.k,30,state.good);
 assert.equal(state.k,1);
 assert.ok(Math.abs(maxScale('Rendah',800,360,3)**2*800*360-640000)<1);
});
