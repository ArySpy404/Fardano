import { NavLink , Link} from "react-router-dom"

export default function Navbar () {
    return (
       <nav>
        <div className="name-logo">
          <span className="logo"></span>
        <h1>نشریه مستقل دانش‌آموزی <span>فردانو</span></h1>  
        </div>
        <div className="shortcuts">
            <div className="shortcut">
                <NavLink to="/">خانه</NavLink>
            </div>
            <div className="shortcut">
                <NavLink to="Forum">انجمن</NavLink>
            </div>
            <div className="shortcut">
                <NavLink to="about">درباره‌ما</NavLink>
            </div>
        </div>
        <div className="login-register">
            <Link to='Auth'>ورود/ثبت‌نام</Link>
        </div>
    </nav> 
    )
    
}