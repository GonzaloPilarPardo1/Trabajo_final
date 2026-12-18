import './Search.css'

export default function Search_bar(){

    return(

        <div className="leftside_search_bar">
            <form action="">
                <div className='search_icon'> <i class="bi bi-search"></i></div>
                <input className="search_bar_input" type="text" placeholder="Buscar un chat"></input>
            </form>

        </div>


    )

}