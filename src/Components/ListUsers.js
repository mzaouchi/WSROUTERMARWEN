import CardUser from "./CardUser"

const ListUsers=({users})=>{
    return(
        <div>
            <h1>List Users :</h1>
            {
                users.map((el,i,t)=> <CardUser key={el.id} el={el}/>)
            }
        </div>
    )
}

export default ListUsers