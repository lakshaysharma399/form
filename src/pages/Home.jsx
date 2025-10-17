import { useNavigate } from "react-router-dom";

function Home(){

    const navigate = useNavigate();

    function navigateabout(){
        navigate('/About');
    }

        function navigateForm(){
        navigate('/Form');
    }

    return (
        <>

        <button onClick= {navigateabout}>About</button>
        <button onClick= {navigateForm}>Form</button>
        </>
    )
}


export default Home;