
import GetAll from '../Services/formationService';
import { Link } from 'react-router';
import {use, Suspense} from 'react'
import style from './Formations.module.css'

export default function FormationPage() {
  
   const reponse = GetAll();


    return (
    <Suspense fallback={<p>chargement...</p>}> 
    <PromiseRequester AllPromise={reponse}/>
    </Suspense>

    
  )
}

function PromiseRequester({AllPromise}) {
    const data = use(AllPromise)

    return (<>
        <h1> Voici la liste de nos formations</h1>
        <ul>
            {data.map(f => (<li className={style["item"]} key={f.id}> {f.formation} {f.shortDes}
                <br />
                <p>Cette formation commence  {f.startDate}</p>
                <br />

                 <Link to={`${f.id}`}>
            Détails et inscription</Link>  <hr /></li>))}
        </ul>
</>
    )
    
}



