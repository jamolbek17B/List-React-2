import { useState } from "react"

// const mevalar=["olma","banan","Uzum"]

// function MevalarList(){
//     return(
//         <ul>
//             {mevalar.map((meva,index)=><li key={index}>{meva}</li>)}
//         </ul>
//     )
// }

// export default MevalarList


// const users=[
//     {id:1,name:"Jamolbek"},
//     {id:2,name:"Umarbek"},
//     {id:3,name:"Alijon"},
//     {id:4,name:"Iskandar"}
// ]

// function UserList(){
//     return(
//         <ul>
//             {users.map(user=><li key={user.id}>{user.name}</li>)}
//         </ul>
//     )
// }

// export default UserList

function Mevalarlist(){
    const [items,setItems]= useState(["Olma","Banan","Uzum"])
    // const [clear,setClear]= useState([""])
    const [value,setValue]= useState("")
    const clearItems=()=>{
        setItems([])
    }
    const addItem=()=>{
        setItems([...items,value])
    }
    return(
        <div>
            <button onClick={addItem}>Qo'shish</button>
            <button onClick={clearItems}>Tozalash</button>
            <input type="text" name="" id="" onChange={(e)=>setValue(e.target.value)}/>
            <ul>
                {items.map((item,index)=><li key={index}>{item}</li>)}
            </ul>
        </div>
    )
}

export default Mevalarlist