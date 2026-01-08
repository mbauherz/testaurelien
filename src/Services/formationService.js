import axios from 'axios';

//fais la requete pr obtenir la liste des formations
export default async function GetAll() {

    const request = await axios.get('https://localhost:7049/api/training')
    

    return request.data
}

// requete pour obtenir les infos d'une formation
export async function GetTraningById(id) {

    const request = await axios.get(`https://localhost:7049/api/training/${id}`)
    
    return request.data
}
//requete pour obtenir la liste des inscrits à une séance d'info
export async function GetInfoSessionPpl(id)
{
const request = await axios.get(`https://localhost:7049/api/training/${id}/participant`)
}



// requete pour s'inscrire à la seance d'information
export async function InscriptionSeanceInfo(formData, id)
{

    const request = await axios.post(`https://localhost:7049/api/training/${id}/participant`, formData)

    return request.data.id
}




