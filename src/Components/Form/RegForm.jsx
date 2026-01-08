import { useState, Suspense, use } from 'react';
import { useParams } from 'react-router';
import axios from 'axios';
import { InscriptionSeanceInfo } from '../../Services/formationService';
import style from './RegForm.module.css'


export default function RegForm() {

  const { id } = useParams();
  const [userName, setUserName] = useState('');
  const [email, setMail] = useState('');
  const [acceptNL, setAcceptNL] = useState('false')


  const handleNewsLetter = (e) => {
    e.preventDefault();
    setAcceptNL(true);
    setButtonOff(true)
    
  
  }

  const handleUserName = (e) => {
    setUserName(e.target.value)
  }
  const handleChangeMail = (e) => {
    setMail(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    //création de l'obj a envoyer dans la requete

    
    const formData = { "email": email, "newsletterAuthorized": setBool(acceptNL), "trainingSessionId": id } //mapper au format de la webapi
    
    InscriptionSeanceInfo(formData, id);
    console.log()
    console.log(formData, id)
    
      }

  return (
    <>
      <div>Vous souhaitez vous inscrire ?</div>
      <p>Remplissez le formulaire ci-dessous</p>


      <form className={style["form"]} onSubmit={handleSubmit}>      
       <label htmlFor="user-name">Nom d'utilisateur :</label>
        <input placeholder='ex : georgesdu88' name="user-name" type="text" value={userName} onChange={handleUserName} /><br />
        <label htmlFor="email">Adresse Mail :</label> {'   '}
        <input type="text" value={email} onChange={handleChangeMail} />
        <div><button type='click' value={acceptNL} disabled={acceptNL === true && true} onClick={handleNewsLetter}> Je souhaite m'inscrire à la newLetter</button></div> 
        <label htmlFor="inscription"> Je souhaite m'inscrire à la formation <button type='submit' onSubmit={handleSubmit}>Clique ici</button></label>
      </form>
     
    </>

  )
}
function setBool(string)
{
  if (string == 'false')
  {
    return false
  }
  return true;
}


