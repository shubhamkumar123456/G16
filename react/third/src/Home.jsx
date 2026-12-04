// rafce
import React, { useMemo, useRef, useState } from 'react'

const Home = () => {

    let x = useRef()  //{current : undefined} // {current : <input/>}
    let y = useRef()  //{current : undefined}  //{current : <input/>}
    let z = useRef()  //{current : undefined} //{current : <input/>}


    const [arr , setArr] = useState([
      {id:1 , expenseName:"zoo", price:300, date:"24-08-26"},
      {id:2 , expenseName:"dinner", price:100, date:"24-08-26"},
      {id:3 , expenseName:"parking", price:300, date:"22-08-26"},
      {id:4 , expenseName:"petrol", price:200, date:"23-08-26"},
      {id:5 , expenseName:"movies", price:1000, date:"21-08-26"},
    ]);


    let total =useMemo(()=>{
        let sum = 0;
        for(let i=0; i<arr.length; i++){
          sum = sum + arr[i].price;
        }
        return sum
    }, [arr.length])

    // let arr = [
    //   {id:1 , expenseName:"zoo", price:300, date:"24-08-26"},
    //   {id:2 , expenseName:"dinner", price:100, date:"24-08-26"},
    //   {id:3 , expenseName:"parking", price:300, date:"22-08-26"},
    //   {id:4 , expenseName:"petrol", price:200, date:"23-08-26"},
    //   {id:5 , expenseName:"movies", price:1000, date:"21-08-26"},
    // ]

    function handleAddExpense(e){
      e.preventDefault();
        console.log("running")

        let obj = {
          id:arr.length+1,
          expenseName : x.current.value,
          price: y.current.value,
          date:z.current.value
        }
        setArr([...arr,obj]);
    }

    // Class test on friday

    function handleDelete(obj, i){
        console.log(obj)
        console.log(i)

        let copyArr = [...arr] // [{}, {}, {}, {}, {}];
        copyArr.splice(i , 1) //[{ } , {} , {} , {}]
        setArr(copyArr);
    }

  return (
    <div>
      <h1>Expense Tracker App</h1>

        <form action="">
            <input id='expenseInput' ref={x} placeholder='enter expense name' type="text" />
            <input id='priceInput' ref={y} placeholder='enter price' type="number" />
            <input id='dateInput' ref={z} type="date" />
            
            <button onClick={handleAddExpense}>Add Expense</button>
        </form>
      <table id='table1' border={1} style={{margin:"30px auto"}}>
        <thead>
          <tr>
              <th>Sno</th>
              <th>Expense Name</th>
              <th>Price</th>
              <th>Date</th>
              <th></th>
          </tr>
        </thead>
        <tbody>
           {
            arr.map((val, i)=>{
              return <tr>
                <td>{val.id}</td>
                <td>{val.expenseName}</td>
                <td>{val.price}</td>
                <td>{val.date}</td>
                <td><button onClick={()=>handleDelete(val,i)}>delete</button></td>
              </tr>
            })
           }
        </tbody>
      </table>

      <h3>Total = {total}</h3>

    </div>
  )
}

export default Home
