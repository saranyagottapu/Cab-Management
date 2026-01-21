import { Link } from "react-router-dom"

function Admin(){
    return(
        <>
        <h2>Admin Dashboard</h2>
        <Link to='/adddriver'>Add Driver</Link>
        <Link to='/view'>View All</Link>
        </>
    )
}
export default Admin