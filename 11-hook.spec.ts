import{test} from '@playwright/test';
test.describe('hooks',async()=>{
    test.beforeAll(async()=>{
        console.log('before all tests');
    });
    test.afterAll(async()=>{
        console.log('after all tests');
    });
    test.beforeEach(async()=>{
        console.log('before each test');
    });
        test('test1',async()=>{
        console.log('test1');
    });

    test.afterEach(async()=>{
        console.log('after each test');
    }); 
        test.beforeEach(async()=>{
        console.log('before each test');
    });

    test('test2',async()=>{
        console.log('test2');
    });
    test.afterEach(async()=>{
        console.log('after each test');
    }); 
}); 