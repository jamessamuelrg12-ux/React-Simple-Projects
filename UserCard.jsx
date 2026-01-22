const userData = [
    {
        name: "James",
        city: "Chennai",
        description: "Frontend developer",
        skills: ["Frontend development", "HTML", "CSS", "JavaScript", "React Js", "Bootstrap", "UI/UX Design", "Node Js"],
        online: false,
        profile: "images/2.jpg"
    },
    {
        name: "Samuel",
        city: "Mumbai",
        description: "Senior Fullstack developer",
        skills: ["Fullstack development", "HTML", "CSS", "JavaScript", "React", "Node", "Sql", "Problem Solving", "Api Deploying"],
        online: true,
        profile: "images/1.jpg"
    },
    {
        name: "Abisha",
        city: "Mumbai",
        description: "Business Analyst",
        skills: ["Communication", "Team Work", "Time Management", "Interactive", "Problem Solving", "Data Manipulation"],
        online: true,
        profile: "images/3.jpg"
    }
]

function User(props) {
    return <div className="card-container">
        <span className={props.online ? "error online" : "error offline"}>
            {props.online ? "Online": "Offline"}
        </span>
        <img src={props.profile} className="img" alt="user"/>
        <h3>{props.name}</h3>
        <h3>{props.city}</h3>
        <p>{props.description}</p>
        <div className="button">
            <button className="primary">Message</button>
            <button className="primary outline">Following</button>
        </div>
        <div className="skills">
            <h5>Skills</h5>
            <ul>
                {props.skills.map((skill, index)=>(
                    <li key={index}>{skill}</li>
                ))}
            </ul>
        </div>
    </div>
}

export const UserCard = () =>{
    return (
        <>
            {userData.map((user, index)=>(
                <User key={index} name={user.name} city={user.city} description={user.description} skills={user.skills}
                online={user.online} profile={user.profile}/>
            ))}
        </>
    )
}