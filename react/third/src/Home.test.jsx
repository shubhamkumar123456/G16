import { describe, expect, test } from "vitest";
import {cleanup, render, screen} from "@testing-library/react"
import Home from "./Home";


describe('Testing expense tracker App',()=>{

    test('this is first test' , ()=>{
    let x = 10;
    let y = 5;
    let ans = x + y;
    expect(ans).toBe(15)
    })

    test('check HomePage Render' , ()=>{
        render(<Home/>);
        cleanup()
    })

    test('check main heading diplay' , ()=>{
         render(<Home/>)
        //  let heading = screen.getByText('Expense Tracker App');
        //  expect(heading).toBeInTheDocument();

        let heading = screen.getByRole('heading',{name:"Expense Tracker App"});
        expect(heading).toBeInTheDocument();
    })

    




})


