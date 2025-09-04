// client/src/App.jsx
import React, {useState, useEffect} from "react";
import ReactDOM from "react-dom/client";

function App(){
  const [token, setToken]=useState(null);
  const [tasks, setTasks]=useState([]);
  const [file, setFile]=useState(null);
  const [status, setStatus]=useState("");

  useEffect(()=>{
    // load tasks if logged in
    if (token) {
      fetch("/api/tasks", {headers:{Authorization:`Bearer ${token}`}})
        .then(r=>r.json()).then(d=>setTasks(d.tasks)).catch(err=>console.error(err));
    }
  }, [token]);

  function login(){
    // mock login: in real usage integrate OAuth or JWT
    fetch("/api/login", {method:"POST", body: JSON.stringify({user:"intern1"}), headers:{"Content-Type":"application/json"}})
      .then(r=>r.json())
      .then(d=>setToken(d.token));
  }

  function uploadProject(){
    if (!file){ setStatus("Choose a file first."); return; }
    const form = new FormData();
    form.append("project", file);
    setStatus("Uploading...");
    fetch("/api/upload-project", {
      method:"POST",
      body: form,
      headers: { Authorization: `Bearer ${token}` }
    }).then(r=>r.json()).then(d=>setStatus(d.message || "Uploaded")).catch(e=>setStatus("Error:"+e.message));
  }

  return (
    <div style={{padding:20, fontFamily:"Arial"}}>
      <h1>Client App — Summer of AI</h1>
      {!token ? <button onClick={login}>Mock Login</button> : <div>Logged in (token)</div>}
      <hr/>
      <h3>Assigned Tasks</h3>
      <ul>{tasks.map(t=> <li key={t.id}><strong>{t.title}</strong> — {t.status}</li>)}</ul>
      <hr/>
      <h3>Submit Project Zip</h3>
      <input type="file" accept=".zip" onChange={e=>setFile(e.target.files[0])} />
      <button onClick={uploadProject}>Upload</button>
      <div style={{marginTop:10}}>{status}</div>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
