function SkillList({title, skills}){

    return (

        <div>

            <h3>{title}</h3>

            <ul>

            {
                skills.map((skill,index)=>(

                    <li key={index}>
                        {skill}
                    </li>

                ))
            }

            </ul>

        </div>

    );

}


export default SkillList;