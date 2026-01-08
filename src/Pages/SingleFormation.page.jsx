import React from 'react'
import {useParams} from 'react-router'
import {use, Suspense} from 'react'
import { GetTraningById } from '../Services/formationService'
import style from './SingleFormation.module.css'
import RegForm from '../Components/Form/RegForm'


export default function SingleFormationPage() {

    const  {id} = useParams()
    const IdPromise = GetTraningById(id)
    

  return (
    <>
    <Suspense fallback={
        <p>chargement ...</p>
    }>
        <PromiseIdRequester IdPromise={IdPromise}/>
    </Suspense>
    <RegForm/>
    </>
  )
}


export function PromiseIdRequester({IdPromise})
{   
    const reponse = use(IdPromise)

    return (
        <div>
                <h3>{reponse.formation}</h3>
                <hr />
                <p>Durée de la formation : {reponse.duration} jours

                <br />
                Elle démarrera le {reponse.startDate}
                <br />

                Les séances d'informations se déroulent  {reponse.infoSessionDatetime}


                </p>
                <div className={style["container-img"]}>
                    <div>{reponse.description}</div>
                <img className={style["img"]} src={`https://localhost:7049${reponse.imageUrl}`} alt={`img-${reponse.id}`} />
                </div>
                

        </div>
    )
}