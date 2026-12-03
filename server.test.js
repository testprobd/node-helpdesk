const test=require('node:test'); const assert=require('node:assert/strict'); const {response}=require('./server');
test('health',()=>assert.deepEqual(response('/health'),{status:'ok'}));
