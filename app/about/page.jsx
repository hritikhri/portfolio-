import ContactME from "@/components/ContactME";
import LanguageCard from "@/components/LanguageCard";

export default function About (){
    return (<>
    <div className="about flex bg-green-900 items-center">
        <h1>about Section</h1> 
        <div className="Programing-languages">
            <LanguageCard/>             
        </div>
        <div className="contactMe">
            <h1>Contacrt me</h1>
            <ContactME/>
        </div>
    </div>
    </>);
}