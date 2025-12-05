import student from "./script1.js";
import contact from "./script2.js";
import { printContact } from "./script2.js";

console.log(student)

let names = ["Giulia", "Luca", "Sarah"]

const student_contact = contact({student}, names )
console.log(student_contact)

const contactPrint = printContact(student_contact)
console.log(contactPrint)