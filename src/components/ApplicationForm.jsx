import { useState} from "react";

function ApplicationForm(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [skills,setSkills] = useState("");
    const [experience, setExperience] = useState("");
    const [role, setRole] = useState("");
    const [resume, setResume] = useState("");
    const [terms, setTerms] = useState(false);

    const handleSubmit = (event) =>{
        event.preventDefault();

        if (name.trim() === ""){
            alert("Name is Required");
            return;
        }

        if (!email.includes("@")){
            alert("please enter a valid email");
            return;
        }

        if(!terms){
            alert("please accept terms and conditions");
            return;
        }

        alert("Application Submitted Successfully");

        console.log({
            name,
            email,
            phone,
            skills,
            experience,
            role,
            resume,
            terms,

        });
    };

    return (
        <div
        style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "20px",
        border: "1px solid gray",
        borderRadius: "10px",
      }}
     >
         <h1>Application Form</h1>
         <form onSubmit={handleSubmit}>
            
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <br /><br />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <br /><br />

            <input
              type="text"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <br /><br />

            <input 
             type="text"
             placeholder="skills"
             value={skills}
             onChange={(e) => setSkills(e.target.value)}
            />
            <br /><br />

            <input 
              type="text"
              placeholder="Experience"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
            />
            <br /><br />

            <input
               type="text"
               placeholder="Preferred Role"
               value={role}
               onChange={(e) => setRole(e.target.value)}
            />
             <br /><br />

             <input
               type="text"
               placeholder="Resume URL"
               value={resume}
               onChange={(e) => setResume(e.target.value)}
            />
             <br /><br />

            <label>
             <input
               type="checkbox"
               checked={terms}
               onChange={(e) => setTerms(e.target.checked)}
             />

                 I accept the Terms & Conditions
            </label>
            <br /><br />

            <button type="submit">
                Submit Application
            </button>

         </form>
        </div>
    );

}
export default ApplicationForm;