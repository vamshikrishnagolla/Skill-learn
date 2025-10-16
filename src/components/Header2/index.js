import './index.css'
import LearnBigImage from '..//..//assets/LearnBigImage.png'
import VectorTop from '..//..//assets/VectorTop.png'
import logo from '../../assets/Group 1.png'
import {NavLink} from 'react-router-dom'

const Header2 = () => (
    <div className="front-page-bg-clubs">  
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
                <div className='learn-big-continer'>
                    <img src={LearnBigImage} alt="learnimage" className='learnimage'/>
                    <p>Because learning is better when it's for a greater good</p>
                </div>
               <div className='vectorTop'> <img src={VectorTop} alt='vector'/></div>
            </div>
              
        </nav>    
    </div>
);

export default Header2