function EmployeeCard(props){
    return(
        <div>
            <h2>{props.name}</h2>
            <p>{props.comapny}</p>
            <p>{props.skill}</p>
            <p>{props.experience}</p>
            <p>{props.salary}</p>
        </div>
    );
}
export default EmployeeCard;