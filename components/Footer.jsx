import Link from "next/link";

export default function Footer(){
    return (
        <>
        <div className="footer text-gray-500">
            <div className="footer-Links">
                <Link href={"/"}>Home</Link>    
                <Link href={"/projects"}>Projects</Link>    
                <Link href={"/links"}>Links</Link>
                <Link href={"/about"}>About</Link>

            </div>
            <div className="footer-Links">
                <Link href={""}>Github</Link>
                <Link href={""}>Linkedin</Link>
                <Link href={""}>Tweeter</Link>
                <Link href={""}>Instagram</Link>
            </div>
            <div className="footer-Links">
                <Link href={""}>Udemy</Link>
                <Link href={""}>FreeCodeCamp</Link>
                <Link href={""}>Codechef</Link>
                <Link href={""}>Leetcode</Link>
            </div>
        </div> 
        <div className="copyright">
            <p>Find me on 
                {/* <img src="" alt="" /> and <img src="" alt="" /> */}
                </p>
            <h1>Made with ❤ 
                {/* <img src="" alt="" /> */}
                </h1>
        </div>
        </>
    );
}