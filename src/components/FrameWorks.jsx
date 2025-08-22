import {OrbitingCircles} from "./OrbitingCircles.jsx";

export function FrameWorks() {
    const skills1 = [
        "cplus", "css", "figma", "firebase", "git", "github", "html", "java", "javascript", "next", "node",




    ];

    const skills2 = ["office", "python",
        "react", "salesforce", "swift", "three", "ts", "vsc", "wordpress", "eclipse", "jira"];


    return (
        <div className="relative flex h-[15rem] w-full flex-col items-center justify-center overflow-hidden">
            <OrbitingCircles iconSize={40}>
                {skills1.map((skill,index)=>(
                    <Icon key = {index} src = {`images/logos/${skill}.svg`}/>
                ))}
            </OrbitingCircles>
            <OrbitingCircles iconSize={30} radius={100} reverse speed={2}>

                {skills2.map((skill,index)=>(
                    <Icon key = {index} src = {`images/logos/${skill}.svg`}/>
                ))}

            </OrbitingCircles>
        </div>
    );
}

const Icon = ({src}) =>(
    <img src={src} className = 'rounded-sm hover:scale-110'/>

)
