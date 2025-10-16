import './index.css'
import logo from '../../assets/Group 1.png'
import pencil from '../../assets/pencil.png'
import bresh from '../../assets/bresh.png'
import mike from '../../assets/mike.png'
import child from '../../assets/child.png'
import steppers from '../../assets/steppers.png'
import { NavLink } from 'react-router-dom'

const Header = () => (
    <div className="front-page-bg">  
        <nav className="nav-container">
            <div className='nav-header'>
                <div className='nav-bar-large-container'>
                    <div className="logo-container">
                        <img src={logo} alt="logo"/>
                        <h1 className='logo-tittle'>SKILL<span>NEST</span></h1>
                    </div>
                    <ul className='nav-menu'>
                        <li className="nav-menu-item"><NavLink to="/" className="nav-link">HOME</NavLink></li>
                        <li className='nav-menu-item'><NavLink to="/clubs" className="nav-link">CLUBS</NavLink></li>
                        <li className='nav-menu-item'>SOCIAL RESPONSIBILTY</li>
                        <li className='nav-menu-item'>STROIES</li>
                        <li className='nav-menu-item'>JOIN NOW</li>
                        <li className='nav-menu-item'>ABOUT US</li>
                        <li className='nav-menu-item'>LOGIN</li>

                    </ul>
                </div>
                <div className='unless'>
                    <li className='in-unless'>Unless Your <span>Passion</span></li>
                    <li className='in-empower'><span>Empower</span> Your Community</li>
                </div>
                <div className='images'>
                    <img src={child} alt='' className='child'/>
                    <img src={bresh} alt=''className='bresh'/>
                    <img src={pencil} alt=''className='pencil'/>
                    <img src={mike} alt='' className='mike'/>
                </div>
                <div className='get-started-container'>
                    <p className='para'>Whether it's dancing, sketching, singing or painting, Discover how to run your passion into a lifelong Pursuit.</p>
                    <p className='para'>And here its tuition is not your money--<br/><span>it's making difference
                        </span></p>
                </div>
                <div className='get-button-container'>
                    <button className='get-started-button' type='button'>Get Started</button>
                    <button className='become-teacher-button' type='button'>Become a Teacher</button>
                </div>
                <div className='stepper-container'>
                    <img src={steppers} alt="steppers" className='stepper-image'/>
                </div>
            </div>
              
        </nav>    
    </div>
)

export default Header;