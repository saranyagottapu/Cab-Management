import { Link } from "react-router-dom"

function Home(){
    return(
        <>
        <h2>welcome to home</h2>
        <Link to='/reg'>Register here</Link><br/>
        <Link to='/log'>Login here</Link>
        <Link to='/admin'>Admin</Link>
        </>
    )
}
export default Home