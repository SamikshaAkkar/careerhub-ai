function Student(props){
    return(
        <div>
            <h2>{props.name}</h2>
            <p>{props.branch}</p>
            <p>{props.cgpa}</p>
        </div>
    );
}

export default Student;