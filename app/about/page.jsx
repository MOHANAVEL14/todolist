import Image from "next/image";
export default function about() {
  return (
    <>
        <div className='b'>
        <h1>About</h1>
        <Image src="/ab.png" alt="about" width={350} height={200}></Image>
        <div id="abou"></div>
        </div>
    </>
  );
}