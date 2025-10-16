
import Header from '../Header' 
import ExplorClubs from '../ExplorClubs'
import Compines from '..//..//assets/compines.png'
import Whyjoin from '../Whyjoin'
import TrendingClubs from '../TrendingClubs'
import ExploClubs from '../ExploClubs'
import PopularTopics from '../PopularTopics'
import './index.css'

const Home = () => (
  <div className='front-page'>
    <Header/>
    <div className='c'>
      <div className='trusted-container'><img className="trustad-compines" src={Compines} alt="compines" /></div>
      <ExploClubs/>
      <PopularTopics/>
      <TrendingClubs/>
      <ExplorClubs/> 
      <Whyjoin/>
    </div>     
  </div>
)
export default Home;