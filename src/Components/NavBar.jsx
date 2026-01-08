import { Link } from 'react-router'
import style from './NavBar.module.css'
export default function NavBar() {
  return (<>
    <div >
         <nav className={style['nav-bar']}>

           <Link to='/'>Accueil</Link> {'   '}
           <Link to='formations'>Liste des formations</Link>{'   '}
           <Link to='about'>About us</Link>{'   '}

            
    </nav>
    </div>
   
  </>

    
  
  )
}