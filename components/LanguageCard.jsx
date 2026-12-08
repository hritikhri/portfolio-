import { Languages } from "@/app/languages";

export default function LanguageCard() {
  return (
    <>
       <div className="Lan-top flex items-center justify-center">
      {Languages.map((lan, ind) => (          
        <div className="LanguageCard bg-gray-900 h-20 w-100 rounded flex m-1 items-center p-3" key={lan.id}>
          <div className="L-picture h-14 w-20 bg-gray-300 rounded ">{lan.image}</div>
          <div className="L-details p-2">{lan.name}
          </div>
        </div>
    )
)}
</div>   
    </>
  );
}