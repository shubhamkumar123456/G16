import { expect, test } from "vitest";




test('this is first test' , ()=>{
    let x = 10;
    let y = 5;
    let ans = x + y;

    expect(ans).toBe(10)
})