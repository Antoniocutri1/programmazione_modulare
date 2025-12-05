
const contact = ({student}, names ) =>{
    student.contact = names
    return student;
}

export default contact;



export function printContact({contact }) {
    return 'Elenco contatti ' + contact.join(', ');
}
