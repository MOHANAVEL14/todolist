import Image from "next/image"
export default function(){
    return(
        <>
        <div className="b">
            <h1>Contact</h1>
            <Image src="/co.png" alt="contact" width={350} height={250}></Image>
            <div id="cont"></div>
        </div>
        </>
    )
}