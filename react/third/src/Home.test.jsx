import { describe, expect, test } from "vitest";
import {cleanup, render, screen, within} from "@testing-library/react"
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
        cleanup();
    })

    //3) Check intial data display 

        test('check intial data render', ()=>{
            render(<Home/>)
            // let allRows = screen.getAllByRole('row');  //[tr, tr, tr, tr...]
            // expect(allRows.length).toBe(6);

            let table = document.querySelector('#table1');
            let allRows = within(table).getAllByRole('row');
             expect(allRows.length).toBe(6);
             cleanup()
        })

    //4) Check intial total expense

        test('should display initial total 1900',()=>{
                render(<Home/>);
            let total = screen.getByText('Total = 1900');
            expect(total).toBeInTheDocument();
        })

    //5) Check add expense functionality
    //6) Check remove expense functionality
    //7) Check expense filter functionality
    

})

// 811
// 794
// 799
// 0021
// 875
// 292
// 487
