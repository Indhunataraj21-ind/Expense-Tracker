
import ExpenseItem from "./ExpenseItem.jsx"


function History(props){
const expenses=props.value

    return(
        <>
        <div className="history">
            <h1>History</h1>
            {
                expenses.map((item)=>(
                    <ExpenseItem key={item.id} 
                    value={item}
                    isEditing={props.itemToEdit===item._id} 
                    deleteExpense={props.deleteExpense} 
                    setItemToEdit={props.setItemToEdit}
                    />
                ))
            }
        </div>
        </>
    )
}
export default History;



// import React from 'react'
// import ExpenseItem from './ExpenseItem'
// function History(props) {
// const expenses = props.expense
//   return (
//     <>
//     <div className='History'>
//     <h3>History</h3>
//     {
//         expenses.map((expense)=>(
//         <ExpenseItem key={expense._id}
//         expense={expense}
//         isEditing={props.itemToEdit===expense._id}
//         deleteExpense={props.deleteExpense}
//         setItemToEdit={props.setItemToEdit}/>
//         ))
//     }
//     </div>
//     </>
//   )
// }
// export default History
